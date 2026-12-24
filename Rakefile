RUBY_VERSION_FILE = File.join(__dir__, ".ruby-version")
EXPECTED_RUBY_VERSION = File.read(RUBY_VERSION_FILE).strip
unless RUBY_VERSION == EXPECTED_RUBY_VERSION
  abort "Este sitio requiere Ruby #{EXPECTED_RUBY_VERSION}; está activo Ruby #{RUBY_VERSION}. Activa la versión indicada en .ruby-version."
end

require "cgi"
require "date"
require "pathname"
require "rake"
require "rbconfig"
require "uri"
require "yaml"

RUBY_BIN = File.dirname(RbConfig.ruby)
ENV["PATH"] = ([RUBY_BIN] + ENV.fetch("PATH", "").split(File::PATH_SEPARATOR)).uniq.join(File::PATH_SEPARATOR)

module SiteTasks
  ROOT = File.expand_path(__dir__)
  ARTICLES_DIR = File.join(ROOT, "_articulos")
  SITE_DIR = File.join(ROOT, "_site")

  module_function

  def article_files
    Dir.glob(File.join(ARTICLES_DIR, "*.md")).sort
  end

  def article_metadata(path, errors)
    content = File.read(path)
    match = content.match(/\A---\r?\n(.*?)\r?\n---(?:\r?\n|\z)/m)
    unless match
      errors << "#{relative(path)}: falta el bloque de metadatos YAML"
      return
    end

    YAML.safe_load(match[1], permitted_classes: [Date], aliases: true) || {}
  rescue Psych::Exception => error
    errors << "#{relative(path)}: YAML inválido (#{error.message.lines.first.strip})"
    nil
  end

  def relative(path)
    Pathname.new(path).relative_path_from(Pathname.new(ROOT)).to_s
  end

  def present?(value)
    !value.nil? && !value.to_s.strip.empty?
  end

  def validate_articles
    errors = []
    files = article_files
    errors << "#{relative(ARTICLES_DIR)}: no hay artículos Markdown" if files.empty?

    files.each do |path|
      metadata = article_metadata(path, errors)
      next unless metadata.is_a?(Hash)

      %w[title_es date].each do |field|
        errors << "#{relative(path)}: falta el campo obligatorio «#{field}»" unless present?(metadata[field])
      end

      if present?(metadata["date"])
        begin
          Date.iso8601(metadata["date"].to_s)
        rescue Date::Error
          errors << "#{relative(path)}: «date» debe tener formato YYYY-MM-DD"
        end
      end

      has_images = metadata.any? do |field, value|
        (field == "image" || field.start_with?("cover_")) && present?(value)
      end
      if has_images
        %w[alt_es alt_en].each do |field|
          errors << "#{relative(path)}: falta «#{field}» para las imágenes" unless present?(metadata[field])
        end
      end
    end

    report("Metadatos de artículos", errors)
  end

  def report(label, errors)
    if errors.empty?
      puts "#{label}: correcto."
    else
      warn "#{label}: se encontraron #{errors.length} problema(s):"
      errors.each { |error| warn "  - #{error}" }
      abort
    end
  end

  def internal_target(page, url)
    escaped_url = URI::DEFAULT_PARSER.escape(url, /[^A-Za-z0-9\-._~:\/?#\[\]@!$&'()*+,;=%]/)
    uri = URI.parse(escaped_url)
    return if uri.scheme || uri.host

    path = URI::DEFAULT_PARSER.unescape(uri.path.to_s)
    target = if path.empty?
      page
    elsif path.start_with?("/")
      File.expand_path(path.delete_prefix("/"), SITE_DIR)
    else
      File.expand_path(path, File.dirname(page))
    end

    root = "#{SITE_DIR}/"
    return [:outside, url] unless target == SITE_DIR || target.start_with?(root)

    target = File.join(target, "index.html") if File.directory?(target)
    [target, uri.fragment]
  rescue URI::InvalidURIError
    [:invalid, url]
  end

  def validate_links
    pages = Dir.glob(File.join(SITE_DIR, "**", "*.html")).sort
    abort "No se encontró el sitio generado en #{relative(SITE_DIR)}; ejecuta «rake build»." if pages.empty?

    errors = []
    pages.each do |page|
      html = File.read(page).gsub(/(<script\b[^>]*>).*?<\/script\s*>/im, "\\1")
      tags = html.scan(/<\s*(?:a|area|link|script|img|source|video|audio|iframe)\b[^>]*>/im)

      tags.each do |tag|
        %w[href src poster].each do |attribute|
          match = tag.match(/\b#{attribute}\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/im)
          next unless match

          url = CGI.unescapeHTML(match.captures.compact.first.to_s)
          next unless present?(url)

          target_info = internal_target(page, url)
          next unless target_info

          target, = target_info
          source = "#{relative(page)}: #{url}"
          case target
          when :invalid
            errors << "#{source} (URL local inválida)"
          when :outside
            errors << "#{source} (la ruta sale de _site)"
          else
            unless File.file?(target)
              errors << "#{source} (no existe #{relative(target)})"
            end
          end
        end
      end
    end

    report("Enlaces y recursos internos", errors)
  end

  def validate_sitemap
    sitemap_path = File.join(SITE_DIR, "sitemap.xml")
    errors = []
    errors << "No se encontró sitemap.xml en #{relative(SITE_DIR)}; ejecuta «rake build»." unless File.file?(sitemap_path)
    if File.file?(sitemap_path)
      content = File.read(sitemap_path)
      errors << "sitemap.xml está vacío" if content.strip.empty?
      errors << "sitemap.xml no contiene <urlset>" unless content.include?("<urlset")
    end
    report("Sitemap", errors)
  end

  def validate_meta
    pages = Dir.glob(File.join(SITE_DIR, "**", "*.html")).sort
    abort "No se encontró el sitio generado en #{relative(SITE_DIR)}; ejecuta «rake build»." if pages.empty?

    errors = []
    pages.each do |page|
      # Omitir archivos de verificación de Google Search Console
      next if File.basename(page).match?(/\Agoogle[a-z0-9]+\.html\z/i)

      html = File.read(page)
      rel = relative(page)

      errors << "#{rel}: falta la etiqueta <title>" unless html.match(/<title\b[^>]*>.*?<\/title>/im)
      errors << "#{rel}: falta la metatag description" unless html.match(/<meta\b[^>]*name\s*=\s*(?:"description"|'description'|description)[^>]*>/im)
      errors << "#{rel}: falta el link canonical" unless html.match(/<link\b[^>]*rel\s*=\s*(?:"canonical"|'canonical'|canonical)[^>]*>/im)
      errors << "#{rel}: falta el bloque JSON-LD" unless html.match(/<script\b[^>]*type\s*=\s*(?:"application\/ld\+json"|'application\/ld\+json'|application\/ld\+json)[^>]*>.*?<\/script>/im)
    end

    report("Metaetiquetas y SEO", errors)
  end
end

desc "Genera el sitio con Jekyll"
task :build do
  sh "bundle", "exec", "jekyll", "build"
end

desc "Inicia el servidor local de Jekyll"
task :serve do
  sh "bundle", "exec", "jekyll", "serve"
end

namespace :ruby do
  desc "Muestra la versión de Ruby fijada para el sitio"
  task :version do
    puts "Ruby #{RUBY_VERSION} (versión del sitio: #{EXPECTED_RUBY_VERSION})"
  end
end

namespace :check do
  desc "Valida los metadatos de los artículos"
  task :articles do
    SiteTasks.validate_articles
  end

  desc "Genera el sitio y valida enlaces y recursos internos"
  task links: :build do
    SiteTasks.validate_links
  end

  desc "Valida el sitemap.xml generado"
  task sitemap: :build do
    SiteTasks.validate_sitemap
  end

  desc "Valida las metaetiquetas y JSON-LD en el sitio generado"
  task meta: :build do
    SiteTasks.validate_meta
  end
end

desc "Ejecuta todas las comprobaciones"
task check: ["check:articles", "check:links", "check:sitemap", "check:meta"]
