---
draft: false
toc: false
layout: post
slug: "steamvr-1-20-surumune-guncellendi"
title: "SteamVR 1.20 Sürümüne Güncellendi"
description: "SteamVR 1.20 güncellemesi yayınlandı; Tundra Tracker tam vücut hareket takip cihazlarına resmi destek ve çeşitli performans iyileştirmeleri sunuldu."
date: 2021-10-28T22:00:00+03:00
categories: ["blog"]
tags: ["ar", "kickstarter", "sanal-gerceklik", "steam", "steamvr", "tundra-labs", "tundra-tracker", "vr"]
authors: ["Omer"]
---

SteamVR için yayınlanan yeni [güncelleme](https://steamcommunity.com/games/250820/announcements/detail/3047241030493417563) ile ilgili en dikkat çekici detay, [Kickstarter](https://www.kickstarter.com/projects/tundralabs/tundra-tracker/description) kampanyası büyük başarıya ulaşan [Tundra Labs](https://tundra-labs.com/)'ın **Tracker** isimli ürününe resmi destek gelmesi oldu. Kasım ayı itibarıyla kullanıcılara gönderilmeye başlanacak olan ürün, bu sayede kutudan çıkar çıkmaz SteamVR ekosistemiyle tam uyumlu çalışabilecek.

{{< youtube pqBqdpaxhoc >}}

**Öne Çıkan Genel Güncellemeler:**

* Tundra Labs Tracker için tam destek eklendi.
* SteamVR yükleme boyutu optimize edilerek azaltıldı.
* Sol Index kontrolcüsünün tutuş pozisyonundaki hafif hizalama sorunu düzeltildi.

**OpenXR İyileştirmeleri:**

* **Vulkan Desteği:** `XR_KHR_vulkan_enable2` uzantısında `xrCreateDevice` çağrıldığında, uygulama tarafından sağlanan işlev işaretçileri kullanılacak.
* **Kontrolcü Uyumu:** Vive Cosmos ve HP Reverb G2 kontrolcülerinde ABXY ve tetik tuşlarına aynı anda basarak bir "tık" sesini simüle etmek artık mümkün.
* **Emülasyon:** Oculus etkileşim profillerinde karşılığı olmayan bazı bileşen yolları için emülasyon desteği eklendi. Bu sayede Cosmos ve Reverb G2 kontrolcüleri, yerel runtime davranışlarıyla daha uyumlu hale getirildi.
* **Girdi Düzeltmeleri:** Cosmos kontrolcüleri için eksik olan analog çubuk dokunma (.../input/thumbstick/touch) girdi yolu eklendi.
