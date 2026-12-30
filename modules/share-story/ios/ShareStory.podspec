Pod::Spec.new do |s|
  s.name           = 'ShareStory'
  s.version        = '1.0.0'
  s.summary        = 'Historias de Instagram y copiar texto, para PolyGo'
  s.description    = 'Abre la historia de Instagram con una imagen puesta y copia texto al portapapeles.'
  s.author         = 'PolyGo'
  s.homepage       = 'https://polygoidiomas.com'
  s.license        = 'UNLICENSED'
  s.platforms      = { :ios => '16.4' }
  s.swift_version  = '5.9'
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  s.source_files = '**/*.{h,m,swift}'
  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'SWIFT_COMPILATION_MODE' => 'wholemodule'
  }
end
