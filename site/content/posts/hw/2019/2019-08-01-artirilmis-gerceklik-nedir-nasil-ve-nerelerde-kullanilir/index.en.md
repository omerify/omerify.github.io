---
draft: false
toc: true
layout: post
slug: "what-is-augmented-reality-how-and-where-is-it-used"
title: "What is Augmented Reality? How and Where is it Used?"
description: "What is augmented reality (AR) and how does it work? A guide to AR types, smart glasses, spatial computing, current applications, challenges, and the future of AR."
date: 2019-08-01T14:00:00+03:00
lastmod: 2026-12-20T09:30:00+03:00
categories: ["blog"]
tags: ["ar", "augmented-reality", "hyper-reality", "virtual-reality", "dictionary", "vr"]
authors: ["Omer"]
images: ["gelecege-donus-gif-ar-artirilmis-gerceklik.gif"]
resources:
- src: "gelecege-donus-gif-ar-artirilmis-gerceklik.gif"
---

Augmented reality (AR) is no longer a futuristic concept seen only in science fiction movies. Today, AR technologies are used in smartphones, navigation systems, online shopping, education, healthcare, industrial maintenance, gaming, social media filters, and increasingly in smart glasses designed to be worn all day.

One of the most memorable early examples of augmented reality in popular culture appeared in the movie *Back to the Future Part II*. Although fictional at the time, many ideas shown in the movie resemble technologies that exist today.

![A holographic shark lunging at a passerby in front of a movie theater in Back to the Future Part II](gelecege-donus-gif-ar-artirilmis-gerceklik.gif "image credit: Universal Pictures")

> This article was first published in 2019 and was revised in December 2026 to cover current devices, technologies, and use cases.

## What is Augmented Reality?

**Augmented reality (AR)** is a technology that overlays digital content onto the real world in real time. Instead of replacing reality, AR enhances a user's existing environment with computer-generated elements such as images, animations, text, audio, 3D objects, or interactive information.

According to a definition proposed by researcher Ronald Azuma in 1997, which is still widely cited today, a system must have three characteristics to be considered AR:

1. It combines real and virtual elements,
2. It is interactive in real time,
3. It correctly aligns virtual content with the real world in three-dimensional space (registration).

AR experiences are commonly delivered through:

- Smartphones and tablets
- Smart glasses and AR glasses
- Mixed reality headsets
- Vehicle head-up displays (HUDs)
- Smart mirrors and retail displays
- Industrial and medical visualization systems
- Web browsers (via WebXR, without installing an app)

Unlike **virtual reality (VR)**, which creates a fully digital environment, augmented reality keeps the user connected to the physical world while adding virtual elements on top of it.

Today, AR systems may use:

- Cameras
- Depth sensors and LiDAR
- GPS and visual positioning (VPS)
- Accelerometers and gyroscopes (IMU)
- Eye and hand tracking
- Computer vision
- Simultaneous Localization and Mapping (SLAM)
- Artificial intelligence, object recognition, and multimodal AI assistants

These technologies help devices understand the environment and place digital content more realistically.

* * *

## A Brief History

AR is not a new idea, but the hardware needed decades to mature before it could become part of everyday life.

| Year | Milestone |
|---|---|
| **1968** | Ivan Sutherland built one of the first head-mounted displays to overlay computer graphics onto the real world ("The Sword of Damocles"). |
| **1990** | Boeing researcher Tom Caudell used the term "augmented reality" to describe a system for assembling wiring harnesses. |
| **1992** | Louis Rosenberg developed *Virtual Fixtures*, one of the first comprehensive AR systems, at a U.S. Air Force laboratory. |
| **1999** | The open-source ARToolKit made marker-based AR accessible to developers. |
| **2013** | Google Glass introduced the idea of smart glasses to a broad audience. |
| **2016** | Microsoft HoloLens and *Pokemon Go* launched; AR reached millions of people for the first time. |
| **2017** | Apple announced ARKit and Google announced ARCore, bringing AR to hundreds of millions of phones. |
| **2020** | The LiDAR sensor in the iPad Pro and iPhone 12 Pro improved depth sensing for mobile AR. |
| **2023–2024** | Meta Quest 3 popularized full-color passthrough mixed reality; Apple Vision Pro brought the concept of "spatial computing" into the mainstream. |
| **2025** | Samsung Galaxy XR, the first device built on Google's Android XR platform, went on sale; Meta released the Ray-Ban Display glasses with an in-lens display, paired with an EMG wristband. |
| **2026** | Display smart glasses multiplied: products such as Snap's standalone Specs AR glasses, Xreal's Android XR glasses, and other Android XR eyewear accelerated the race for "the device after the smartphone." |

* * *

## Differences Between AR, VR, and MR

Because these terms are frequently confused, it is useful to understand their differences.

| Technology | Description |
|---|---|
| **AR (Augmented Reality)** | Adds digital elements to the real world. |
| **VR (Virtual Reality)** | Creates a fully virtual environment that replaces reality. |
| **MR (Mixed Reality)** | Combines real and virtual worlds, allowing digital objects to interact with physical environments. |
| **XR (Extended Reality)** | An umbrella term covering AR, VR, and MR technologies. |
| **Spatial computing** | The broader approach in which a computer understands physical space and places digital content within it; a term companies like Apple and Google often use instead of XR. |

Today these boundaries are increasingly blurred. Headsets such as Apple Vision Pro, Samsung Galaxy XR, and Meta Quest 3, for example, capture the outside world with cameras and show it on their displays, so they can offer both VR and AR/MR experiences.

### Optical See-Through vs. Video Passthrough

AR devices show the real world to the user in one of two ways:

- **Optical see-through:** The user sees the real world directly through transparent lenses, while digital imagery is projected onto them using optics such as waveguides. Smart glasses and HoloLens use this approach. The real world looks natural and has no lag, but the field of view is narrow and digital images can look faint in bright environments.
- **Video passthrough:** Cameras capture the outside world, and the footage is combined with digital content and shown on displays. Vision Pro, Galaxy XR, and Quest 3 use this approach. Digital content can look much more realistic and solid, but the device is larger and heavier.

* * *

## How Does Augmented Reality Work?

A modern AR system repeats the following steps dozens of times per second:

1. **Sensing:** Cameras, depth sensors, and motion sensors (IMU) collect data about the environment and the user's movements.
2. **Tracking:** The device calculates its position and orientation in space (six degrees of freedom, 6DoF) using methods such as SLAM and visual-inertial odometry.
3. **Scene understanding:** Surfaces such as floors, walls, and tables are detected; a 3D mesh of the environment is built; AI recognizes objects, people, and hands.
4. **Rendering:** Virtual objects are drawn with shadows and reflections that match the room's lighting; parts hidden behind real objects are masked out (occlusion).
5. **Display:** The result is shown to the user on a phone screen, in glasses lenses, or on headset displays.

This loop must run with low latency (ideally under 20 milliseconds); otherwise virtual objects appear to "float," and users may feel discomfort.

* * *

## Types of Augmented Reality

The classification below is still useful for understanding AR, although modern systems often combine several of these methods at once.

### Marker-Based Augmented Reality

Marker-based AR uses visual markers such as QR codes, images, logos, or predefined patterns to trigger digital content.

When the camera recognizes the marker, the application places digital objects or animations on top of it.

Common uses include:

- Product packaging
- Interactive advertisements
- Museum experiences
- Educational materials
- Business cards and brochures

This is one of the earliest widely used AR methods. Today, classic black-and-white markers have largely been replaced by natural image recognition (directly recognizing a poster, book cover, or product).

### Markerless Augmented Reality

Markerless AR does not require predefined markers. Instead, it uses environmental understanding technologies such as:

- SLAM
- Motion tracking
- Plane detection
- Object detection
- Depth sensing

This allows users to place virtual objects almost anywhere in the real world.

Examples include:

- Product placement apps from furniture brands such as IKEA
- AR interior design applications
- Virtual car previews
- Smartphone and headset-based AR games

Most modern mobile AR applications use markerless AR.

### Location-Based Augmented Reality

Location-based AR creates experiences based on the user's geographic location.

GPS, compass, and map data are used to place digital content at specific real-world locations. GPS's margin of error of several meters is now overcome by **visual positioning systems (VPS)**: the camera image is compared with previously scanned street and building data to determine the device's position down to the centimeter. Google Maps' Live View feature is an example.

One of the best-known examples is **Pokemon Go**, where virtual creatures appear in real-world locations through a smartphone camera.

Location-based AR is also used in:

- Tourism and cultural heritage tours
- Pedestrian and vehicle navigation
- City guides
- Military systems
- Event and concert experiences

### Projection-Based Augmented Reality

Projection-based AR (also called spatial AR) projects digital light or graphics directly onto physical surfaces.

Unlike smartphone-based AR, users do not need to look through a screen or wear a device, and several people can see the same experience at the same time.

Applications include:

- Interactive exhibitions
- Industrial assembly and quality control interfaces
- Retail product demonstrations
- Projection mapping shows
- Guidance projected onto a patient's body during surgery

Although sometimes described as hologram-like experiences, projection AR is not true holography.

### Superimposition-Based Augmented Reality

Superimposition AR replaces part or all of a real-world view with digital content.

For example:

- Virtual makeup and hair color apps
- Glasses, watch, and shoe try-on systems
- Furniture replacement previews
- Overlaying medical images (MRI, CT) onto the patient

Face and body tracking form the foundation of this type. Modern e-commerce applications frequently use this method.

### Outlining Augmented Reality

Outlining AR highlights edges, boundaries, or hidden structures that humans may naturally struggle to perceive.

This type of AR is useful in:

- Navigation in low-visibility conditions such as fog or darkness
- Architecture and showing pipes and wiring inside walls
- Engineering
- Medical imaging
- Vehicle assistance systems that warn about lanes and pedestrians

* * *

## Modern Augmented Reality Technologies

### Spatial Computing

Spatial computing refers to systems that digitally understand physical space and allow users to interact naturally with digital content in three-dimensional environments.

The concept entered the mainstream with Apple Vision Pro in 2024. In this approach, app windows are placed around the room instead of being confined to a screen, and they are controlled with the eyes, hands, and voice.

### SLAM (Simultaneous Localization and Mapping)

SLAM technology allows devices to map an environment while simultaneously tracking their position within it.

SLAM is one of the core technologies behind modern AR experiences. On phones, ARKit and ARCore handle this; on headsets, the device's inward- and outward-facing cameras do the job.

### Spatial Anchors and Shared Experiences

Spatial anchors allow a virtual object to be "pinned" to a specific point in the real world. A virtual note you leave on a table stays in the same place when you close and reopen the app, or when you come back the next day. When anchors are shared, multiple people can see the same virtual object in the same place.

### LiDAR and Depth Sensing

LiDAR sensors measure distances using laser light to create accurate depth information.

Modern smartphones and AR headsets use LiDAR and other depth sensors to improve:

- Surface detection
- Object placement
- Environmental understanding and 3D room scanning
- Occlusion realism

On devices without LiDAR, AI can now estimate depth from a single camera image.

### Occlusion

Occlusion refers to virtual objects being realistically hidden behind real-world objects.

For example, if a virtual character correctly disappears behind a real table, the AR system is using occlusion. The ability of people and hands to pass in front of virtual objects relies on the same technology.

### Hand and Eye Tracking

Hand tracking allows users to interact with virtual objects using natural hand gestures without physical controllers. Eye tracking detects where the user is looking; besides enabling interactions such as "look and pinch," it also saves processing power through **foveated rendering**, where only the area being looked at is rendered at full resolution.

A new input method uses muscle signals detected at the wrist: EMG (electromyography) wristbands such as Meta's Neural Band can turn subtle finger movements into commands, even while your hand is resting in your pocket.

### Display and Optics Technologies

Optics are the hardest engineering problem for glasses-style AR devices. Waveguides, micro-LED, and micro-OLED displays are used to deliver images to the eye through a thin, transparent lens. There are still serious trade-offs between field of view, brightness, color accuracy, and weight.

### The Convergence of AI and AR

In 2019, AR mostly meant 3D objects; today, the fastest-growing area is **AI assistants that can see and hear**. The camera in a pair of glasses sends what you see, and the microphone sends what you hear, to an AI model; the assistant can then translate the sign in front of you, recognize a product, give directions, or turn conversations into live captions.

AI also makes AR content easier to create: generating 3D models from a few phone photos, capturing places photorealistically with methods such as **Gaussian splatting**, or generating 3D objects from text are now possible.

### Platforms and Standards

The main platforms used by AR developers include:

- **ARKit** and **visionOS** (Apple)
- **ARCore** and **Android XR** (Google)
- **Meta Horizon OS** (Meta Quest headsets)
- **OpenXR:** An open standard that provides compatibility across different devices
- **WebXR:** A web standard that lets AR and VR experiences run in the browser without installing an app
- Development tools such as **Unity**, **Unreal Engine**, and Snap's **Lens Studio**

* * *

## Today's AR Devices

AR hardware today falls roughly into four groups:

| Category | Examples | Characteristics |
|---|---|---|
| **Smartphones and tablets** | iPhone, Android phones, iPad | The most widespread AR platform; AR is already available on billions of devices. |
| **Mixed reality headsets** | Apple Vision Pro, Samsung Galaxy XR, Meta Quest 3 / 3S | Powerful AR and VR experiences through video passthrough, but heavy and not suitable for all-day use. |
| **Display smart glasses and AR glasses** | Meta Ray-Ban Display, Snap Specs, Xreal glasses, Android XR glasses | Look close to ordinary glasses; show notifications, directions, translations, and AI responses in the lens. |
| **Display-free AI glasses** | Ray-Ban Meta, audio-first Android XR glasses | Offer an AI assistant via camera, microphones, and speakers; since they do not overlay images, they are not strictly AR, but they are an important step toward AR glasses. |

The industry's long-term goal is to fit the capabilities of today's headsets into the size of ordinary glasses. Meta's Orion prototype, unveiled in 2024, was one example of how close that goal can get.

* * *

## Where is Augmented Reality Used?

### Gaming

AR games became globally popular through mobile games like Pokemon Go.

Today AR is also used in:

- Mixed reality games that turn the living room into a play area
- Multiplayer experiences
- Fitness games
- Educational games
- Interactive storytelling

### Education

AR helps students visualize complex subjects more effectively.

Examples include:

- 3D anatomy visualization
- Interactive science lessons
- On-site reconstructions of historical buildings and events
- Engineering simulations
- Textbook images that come to life

### Healthcare

Medical AR systems are used for:

- Surgical planning and intraoperative guidance
- Medical training
- Vein visualization
- Rehabilitation and physical therapy
- Patient education

### Accessibility

AR glasses and AI assistants have also started to play an important role in accessibility:

- Turning conversations into live captions in the glasses lens for deaf and hard-of-hearing users
- Describing nearby objects, text, and obstacles aloud for blind and low-vision users
- Instantly translating foreign-language speech and signs

### Retail and E-Commerce

Retail companies use AR to improve customer experience and reduce return rates.

Common examples:

- Virtual try-ons for clothing, glasses, and shoes
- Makeup simulation
- Furniture placement previews
- 3D visualization of products at real-world scale

### Manufacturing and Industry

AR helps technicians and workers by projecting technical information directly into their field of view.

Industrial AR can improve:

- Maintenance efficiency
- Safety
- Assembly guidance
- Remote expert assistance
- Employee training
- Working with digital twins of factories

### Architecture and Construction

Architects and engineers can view buildings that have not yet been built at full scale on the actual site, and detect errors early by comparing work in progress with the project drawings.

### Navigation and Automotive

AR navigation systems can project directions directly onto the phone camera view, onto roads, or onto vehicle windshields.

Modern vehicles increasingly use AR-based head-up displays (AR-HUDs). Besides speed and direction information, these displays can mark the lane to turn into or a hazard ahead directly on the road.

### Social Media and Communication

AR filters and effects became extremely popular through platforms such as Instagram, Snapchat, and TikTok.

These effects commonly use:

- Facial recognition and face tracking
- Real-time tracking
- AI-powered segmentation
- Effects created with generative AI

AR is also used in remote communication: 3D digital avatars such as the "Personas" on Vision Pro aim to make video calls feel as if participants are physically in the same room.

* * *

## Challenges and Limitations

There are still significant obstacles to the widespread adoption of AR:

- **Hardware trade-offs:** Balancing battery life, heat, weight, field of view, and display brightness is difficult. Glasses that are light enough and powerful enough to wear all day remain an unsolved engineering problem.
- **Price:** Advanced headsets and display glasses are still expensive for many users.
- **Privacy:** Always-on cameras and microphones raise serious questions about the privacy of both the user and the people around them. Whether bystanders know they are being recorded, facial recognition, and where data is processed remain matters of debate.
- **Safety and attention:** Notifications projected into the field of view can cause distraction, especially in traffic.
- **Social acceptance:** The backlash during the Google Glass era showed that public acceptance matters as much as technical success.
- **Content and the "killer app":** A use case that would make AR essential for everyone, like messaging on smartphones, has not yet emerged clearly. AI assistants are seen as the closest candidate to fill this gap.

* * *

## Hyper Reality and the Future of AR

The term **hyper reality** generally refers to a future in which digital and physical experiences blend deeply and the real and the virtual become indistinguishable. The concept is rooted in French philosopher Jean Baudrillard's work on simulation.

Although it does not have a universally accepted technical definition, the idea often includes:

- Persistent digital layers
- AI-driven personalization
- Smart city integration
- Wearable computing
- Spatial computing ecosystems

Designer and filmmaker Keiichi Matsuda's 2016 short film *Hyper-Reality* strikingly shows the dark side of this future: a city overflowing with ads, notifications, and gamified tasks, where the real world has become almost invisible.

<https://vimeo.com/166807261>

When the film was released, it seemed like a distant fantasy. Today, thanks to display smart glasses, AI assistants that can see, and spatial computing platforms, pieces of this scenario are becoming real one by one. In the coming years, the real question will not be whether AR is possible, but who controls these layers, how much advertising they contain, and how privacy is protected.

* * *

## Important Notes

- AR is not the same as VR, although modern mixed reality headsets can offer both.
- Modern AR relies heavily on artificial intelligence, computer vision, and sensor fusion.
- Many early AR concepts became practical only after advances in smartphone hardware and real-time graphics.
- Display-free AI glasses are not strictly AR, but they are paving the way for AR glasses to become mainstream.
- The rise of wearable devices, AI assistants, and spatial computing may significantly expand AR usage in the coming years.
- Some older AR classifications overlap today because modern systems often combine multiple techniques simultaneously.
