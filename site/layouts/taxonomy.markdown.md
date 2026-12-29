{{- $j := dict "noHTMLEscape" true -}}
{{- $title := partial "page-title.html" . -}}
{{- $mdURL := "" -}}
{{- with .OutputFormats.Get "Markdown" }}{{ $mdURL = .Permalink }}{{ end -}}
---
title: {{ jsonify $j $title }}
url: {{ jsonify $j .Permalink }}
{{- with $mdURL }}
markdown_url: {{ jsonify $j . }}
{{- end }}
language: {{ jsonify $j (.Language.Locale | default .Language.Lang) }}
kind: "taxonomy"
count: {{ len .Data.Terms }}
site: {{ jsonify $j .Site.Title }}
llms_txt: {{ jsonify $j ("llms.txt" | absURL) }}
---

# {{ $title }}

{{- range .Data.Terms.ByCount }}
{{- $termPage := .Page }}
{{- $tMD := $termPage.Permalink }}
{{- with $termPage.OutputFormats.Get "Markdown" }}{{ $tMD = .Permalink }}{{ end }}
- [{{ $termPage.Title }}]({{ $tMD }}) ({{ .Count }})
{{- end }}
