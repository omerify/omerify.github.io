{{- $j := dict "noHTMLEscape" true -}}
{{- $mainSections := site.Params.mainSections | default (slice "posts") -}}
{{- $posts := where .Site.RegularPages "Type" "in" $mainSections -}}
{{- $posts = where $posts "Params.noindex" "ne" true -}}
{{- $pages := where .Site.RegularPages "Section" "pages" -}}
{{- $pages = where $pages "Params.noindex" "ne" true -}}
{{- $mdURL := "" -}}
{{- with .OutputFormats.Get "Markdown" }}{{ $mdURL = .Permalink }}{{ end -}}
---
title: {{ jsonify $j .Site.Title }}
description: {{ jsonify $j (.Site.Params.description | default "") }}
url: {{ jsonify $j .Permalink }}
{{- with $mdURL }}
markdown_url: {{ jsonify $j . }}
{{- end }}
language: {{ jsonify $j (.Language.Locale | default .Language.Lang) }}
total_posts: {{ len $posts }}
llms_txt: {{ jsonify $j ("llms.txt" | absURL) }}
llms_full_txt: {{ jsonify $j (printf "%s/llms-full.txt" .Language.Lang | absURL) }}
archive_json: {{ jsonify $j (printf "%s/api/posts.json" .Language.Lang | absURL) }}
json_feed: {{ jsonify $j (printf "%s/feed.json" .Language.Lang | absURL) }}
---

# {{ .Site.Title }} ({{ .Language.Label | default .Language.Lang }})

> {{ .Site.Params.description }}

## Machine-Readable Endpoints

- [Root LLM Guide]({{ "llms.txt" | absURL }})
- [Language LLM Guide ({{ .Language.Lang }})]({{ printf "%s/llms.txt" .Language.Lang | absURL }})
- [Full-Text Bundle ({{ .Language.Lang }})]({{ printf "%s/llms-full.txt" .Language.Lang | absURL }})
- [Recent Posts Full Markdown ({{ .Language.Lang }})]({{ printf "%s/llms-recent.txt" .Language.Lang | absURL }})
- [Complete Archive Catalog JSON ({{ .Language.Lang }})]({{ printf "%s/api/posts.json" .Language.Lang | absURL }})
- [JSON Feed 1.1 ({{ .Language.Lang }})]({{ printf "%s/feed.json" .Language.Lang | absURL }})
- [RSS 2.0 Feed ({{ .Language.Lang }})]({{ printf "%s/index.xml" .Language.Lang | absURL }})

{{- if gt (len $pages) 0 }}

## Pages
{{- range $pages }}
{{- $pMeta := partial "ai-page-meta.html" . }}
- [{{ .Title }}]({{ $pMeta.markdownURL | default .Permalink }}){{ with $pMeta.summary }}: {{ . }}{{ end }}
{{- end }}
{{- end }}

## Recent Posts (Latest 30 of {{ len $posts }})
{{- range first 30 $posts }}
{{- $pMeta := partial "ai-page-meta.html" . }}
- [{{ .Title }}]({{ $pMeta.markdownURL | default .Permalink }}) ({{ .PublishDate.Format "2006-01-02" }}){{ with $pMeta.summary }}: {{ . }}{{ end }}
{{- end }}
