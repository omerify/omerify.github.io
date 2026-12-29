{{- $j := dict "noHTMLEscape" true -}}
{{- $title := partial "page-title.html" . -}}
{{- $pages := where .RegularPages "Params.noindex" "ne" true -}}
{{- $mdURL := "" -}}
{{- with .OutputFormats.Get "Markdown" }}{{ $mdURL = .Permalink }}{{ end -}}
---
title: {{ jsonify $j $title }}
{{- with .Description }}
description: {{ jsonify $j . }}
{{- end }}
url: {{ jsonify $j .Permalink }}
{{- with $mdURL }}
markdown_url: {{ jsonify $j . }}
{{- end }}
language: {{ jsonify $j (.Language.Locale | default .Language.Lang) }}
taxonomy: {{ jsonify $j .Data.Plural }}
count: {{ len $pages }}
site: {{ jsonify $j .Site.Title }}
llms_txt: {{ jsonify $j ("llms.txt" | absURL) }}
---

# {{ $title }}

{{- with .Params.bio }}

> {{ . }}
{{- end }}
{{- with .Params.social }}

## Social Profiles
{{- range $k, $v := . }}
- **{{ $k }}**: {{ $v }}
{{- end }}
{{- end }}
{{- with .RawContent }}
{{- $body := partial "ai-markdown-body.html" $ }}
{{- if $body }}

{{ $body }}
{{- end }}
{{- end }}

{{- if gt (len $pages) 0 }}

## Posts ({{ len $pages }})
{{- range $pages }}
{{- $pMeta := partial "ai-page-meta.html" . }}
- [{{ .Title }}]({{ $pMeta.markdownURL | default .Permalink }}){{ if not .PublishDate.IsZero }} ({{ .PublishDate.Format "2006-01-02" }}){{ end }}{{ with $pMeta.summary }}: {{ . }}{{ end }}
{{- end }}
{{- end }}
