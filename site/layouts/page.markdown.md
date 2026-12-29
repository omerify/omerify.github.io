{{- $meta := partial "ai-page-meta.html" . -}}
{{- $j := dict "noHTMLEscape" true -}}
{{- $mainSections := site.Params.mainSections | default (slice "posts") -}}
{{- $related := slice -}}
{{- if in $mainSections .Type -}}
  {{- $relPages := where (.Site.RegularPages.Related .) "Params.noindex" "ne" true | first 5 -}}
  {{- range $relPages -}}
    {{- $rMD := .Permalink -}}
    {{- with .OutputFormats.Get "Markdown" }}{{ $rMD = .Permalink }}{{ end -}}
    {{- $related = $related | append (dict "title" .Title "url" .Permalink "markdown_url" $rMD) -}}
  {{- end -}}
{{- end -}}
---
title: {{ jsonify $j .Title }}
{{- with $meta.summary }}
description: {{ jsonify $j . }}
{{- end }}
url: {{ jsonify $j .Permalink }}
{{- with $meta.markdownURL }}
markdown_url: {{ jsonify $j . }}
{{- end }}
{{- with $meta.image }}
image: {{ jsonify $j . }}
{{- end }}
language: {{ jsonify $j (.Language.Locale | default .Language.Lang) }}
{{- if not .PublishDate.IsZero }}
date: {{ jsonify $j (.PublishDate.Format "2006-01-02T15:04:05Z07:00") }}
{{- end }}
{{- if not .Lastmod.IsZero }}
lastmod: {{ jsonify $j (.Lastmod.Format "2006-01-02T15:04:05Z07:00") }}
{{- end }}
{{- if gt (len $meta.authors) 0 }}
authors: {{ jsonify $j $meta.authors }}
{{- end }}
{{- if gt (len $meta.categories) 0 }}
categories: {{ jsonify $j $meta.categories }}
{{- end }}
{{- if gt (len $meta.tags) 0 }}
tags: {{ jsonify $j $meta.tags }}
{{- end }}
{{- if gt .WordCount 0 }}
word_count: {{ .WordCount }}
estimated_tokens: {{ $meta.estimatedTokens }}
reading_time_minutes: {{ .ReadingTime }}
{{- end }}
{{- if gt (len $meta.translations) 0 }}
translations:
{{- range $lang, $tURL := $meta.translations }}
  {{ $lang }}: {{ jsonify $j $tURL }}
{{- end }}
{{- end }}
{{- if gt (len $related) 0 }}
related:
{{- range $related }}
  - title: {{ jsonify $j .title }}
    url: {{ jsonify $j .url }}
    markdown_url: {{ jsonify $j .markdown_url }}
{{- end }}
{{- end }}
site: {{ jsonify $j .Site.Title }}
llms_txt: {{ jsonify $j ("llms.txt" | absURL) }}
---

# {{ .Title }}

{{ partial "ai-markdown-body.html" . }}
