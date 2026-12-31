<!-- TOC START -->
**Table of Contents** — 5 subtopics · 9 questions

- [Computer Graphics (Vector & Raster) (4)](#computer-graphics-vector--raster-4)
- [Frequency Domain Filtering (2)](#frequency-domain-filtering-2)
- [Color Models (1)](#color-models-1)
- [Edge Detection (1)](#edge-detection-1)
- [Morphological Operations (1)](#morphological-operations-1)

<!-- TOC END -->

---

# Computer Graphics (Vector & Raster) (4)

## 1. (ক) Vector এবং Raster graphics- এর সংজ্ঞাসহ পার্থক্য লিখুন। *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) `Vector graphics` describes an image with `mathematical objects` — points, lines, curves and polygons — each with its own coordinates, colour and thickness. The file stores instructions to draw the picture, not the picture itself, so it is redrawn from equations at any size with `no loss of quality`. Formats: `SVG, AI, EPS, PDF, CDR`.

   `Raster graphics` stores an image as a `grid of pixels`, each holding a colour value (a bitmap). Pixel count is fixed at creation, so enlarging stretches the pixels and looks blocky — `pixelation`. Formats: `JPEG, PNG, GIF, BMP, TIFF`.

   ```
      Vector : a circle = centre (50,50), radius 25, red
               -> a few bytes, redrawn perfectly at any size

      Raster : the same circle as pixel values
               +--+--+--+--+--+
               |  |##|##|  |  |
               +--+--+--+--+--+     -> fixed resolution
               |##|##|##|##|  |
               +--+--+--+--+--+
   ```

   | Point | Vector graphics | Raster graphics |
   |---|---|---|
   | Stored as | Mathematical paths and shapes | A grid of pixels |
   | Scaling | Any size, no quality loss | Enlarging causes pixelation |
   | Resolution | Independent | Fixed at creation |
   | File size | Small for simple artwork | Large, grows with resolution |
   | Editing | Each object edited separately | Pixels edited; not separable |
   | Best for | Logos, text, icons, CAD drawings | Photographs, scanned images |
   | Rendering | Computed each time — slower | Displayed directly — faster |
   | Software | Illustrator, CorelDRAW, Inkscape | Photoshop, GIMP, MS Paint |

   - A logo stays `vector` so it prints sharp on a business card and a billboard from the same file; a photograph must be `raster`, since no equation can describe the millions of subtly different colours in a real scene.

   দুটি গ্রাফিক্সের পার্থক্য চোখে দেখুন
   ![A raster image and a vector image of the same shape enlarged side by side, the raster version breaking into visible square pixels while the vector version stays perfectly smooth](images/raster-vs-vector-gfg.webp)

   *বড় করলেই পার্থক্যটা ধরা পড়ে। **Raster** ছবি পিক্সেলের গ্রিড — বড় করলে পিক্সেলগুলো চোখে পড়ে এবং ছবি ঝাপসা হয়ে যায় (JPEG, PNG, BMP, GIF)। **Vector** ছবি গাণিতিক সমীকরণে আঁকা রেখা ও বক্ররেখা — যত বড়ই করুন, কম্পিউটার আবার হিসাব করে আঁকে, তাই কখনো ভাঙে না (SVG, AI, EPS)। তাই লোগো ও ব্যানার vector-এ, আর আলোকচিত্র raster-এ রাখা হয়। (Diagram: GeeksforGeeks, "Vector vs Raster Graphics".)*

## 2. (b) Differentiate between vector graphics and raster graphics. What are the applications of computer Graphics? *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 888-889 (ET: N/A)]*

Answer: `Vector graphics` describes an image with mathematical objects — points, lines, curves and polygons — each with coordinates, colour and thickness. It is redrawn from equations at any size, so it scales with `no loss of quality`. Formats: `SVG, AI, EPS, PDF, CDR`.

   `Raster graphics` stores an image as a `grid of pixels` (a bitmap), each holding a colour value. Pixel count is fixed at creation, so enlarging stretches the pixels and causes `pixelation`. Formats: `JPEG, PNG, GIF, BMP, TIFF`.

   | Point | Vector graphics | Raster graphics |
   |---|---|---|
   | Stored as | Mathematical paths | A grid of pixels |
   | Scaling | Any size, no quality loss | Enlarging causes pixelation |
   | Resolution | Independent | Fixed at creation |
   | File size | Small for simple artwork | Large, grows with resolution |
   | Editing | Objects edited individually | Pixel-level editing only |
   | Best for | Logos, icons, text, maps, CAD | Photographs, scans, realistic images |
   | Display speed | Slower — must be computed | Faster — shown directly |
   | Software | Illustrator, CorelDRAW, Inkscape | Photoshop, GIMP |

   Applications of computer graphics
   - `User interfaces` — windows, icons, menus, buttons (the largest use).
   - `CAD/CAM` — designing buildings, machines, circuits, vehicles.
   - `Entertainment` — games, animated films, visual effects, real-time 3D rendering.
   - `Medical imaging` — CT/MRI/ultrasound reconstruction for diagnosis.
   - `Scientific visualisation` — weather models, fluid flow, molecular structure.
   - `Presentation graphics` — charts and infographics.
   - `GIS/cartography` — digital maps, satellite imagery, navigation.
   - `Simulation/training` — flight and driving simulators, surgical training.
   - `Virtual/augmented reality` — immersive training, design review, gaming.
   - `Image processing` — enhancing and analysing photographs, satellite images.
   - `Desktop publishing` — layout of books, posters, packaging.

   - In practice both are combined: an advertisement uses `vector` for the sharp logo/text and `raster` for the photograph.

   Scaling is the test
   ![The same graphic shown as a raster image, which pixelates when enlarged, and as a vector image, which remains sharp at any size](images/raster-vs-vector-gfg.webp)

   ***Raster** — a fixed grid of coloured pixels; resolution-dependent, large files, perfect for photographs and anything with continuous tone. **Vector** — a description in terms of points, lines and curves; resolution-independent, tiny files, perfect for logos, typefaces, maps and technical drawings. Computer graphics applications: CAD, animation, games, GIS, medical imaging, data visualisation and user interfaces. (Diagram: GeeksforGeeks, "Vector vs Raster Graphics".)*

## 3. Raster Image কাকে বলে? *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 CMPCT 944 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `raster image` is an image stored as a rectangular `grid of pixels`, where each pixel holds a colour value. It is also called a `bitmap` image.

   - The word raster comes from the way the picture is drawn — row by row, left to right and top to bottom, exactly as a CRT screen scans.
   ```
      A 5 x 4 raster image = 20 pixels

      +----+----+----+----+----+
      | W  | W  | K  | K  | W  |     each cell holds one colour value
      +----+----+----+----+----+
      | W  | K  | K  | K  | K  |
      +----+----+----+----+----+
      | K  | K  | W  | W  | K  |
      +----+----+----+----+----+
      | W  | K  | K  | K  | W  |
      +----+----+----+----+----+
   ```

   Key properties
   - `Resolution` — the number of pixels, written as width x height, for example 1920 x 1080. It is fixed when the image is created.
   - `Bit depth` — the number of bits per pixel, which decides how many colours are possible.
   ```
      1 bit   :  2 colours (black and white)
      8 bit   :  256 colours or 256 grey levels
      24 bit  :  16.7 million colours (8 bits each for R, G and B)
      32 bit  :  24-bit colour plus an 8-bit alpha (transparency) channel
   ```
   - `File size` grows with both: `Size = width x height x bit depth / 8` bytes, e.g. 1920x1080x24/8 ~= 6 MB uncompressed.
   - `Scaling` — enlarging stretches the fixed pixels, causing `pixelation`, the format's main limitation.

   Formats
   ```
      JPEG : lossy compression, best for photographs, no transparency
      PNG  : lossless, supports transparency, best for screenshots and graphics
      GIF  : 256 colours, supports simple animation
      BMP  : uncompressed, very large
      TIFF : lossless, used in printing and scanning
   ```

   - Raster images come from digital cameras, scanners, screenshots and painting programs — anything capturing real-world detail. The alternative, `vector` graphics, stores mathematical shapes instead of pixels and scales without loss; raster suits photographs, vector suits logos and diagrams.

   Raster image কী
   ![A raster image made of a grid of pixels, shown pixelating under magnification beside a smooth vector equivalent](images/raster-vs-vector-gfg.webp)

   *যে ছবি সারি ও কলামে সাজানো অসংখ্য **পিক্সেলের** সমষ্টি, তাকে raster বা bitmap image বলে। প্রতিটি পিক্সেলে একটি রঙের মান থাকে, আর ছবির মান নির্ভর করে **resolution**-এর উপর (যেমন ১৯২০ × ১০৮০)। ক্যামেরার তোলা সব ছবিই raster। (Diagram: GeeksforGeeks, "Vector vs Raster Graphics".)*

## 4. (৮) ইলুমিনেশন ও শ্যাডিং কী? ইলুমিনেশন এর প্রধান দুইটি অংশ এবং বিভিন্ন প্রকার লাইটিং সোর্স বর্ণনা করুন।২+৩=৫ *[16th NTRCA Lecturer (ICT) (CSE): 2019 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Illumination is the light energy that reaches a point on a surface from the light sources. Shading is the way we use that light to give a color to every pixel of the surface, so that a 3D object looks real on a flat screen. The two main parts of illumination are the light source and the surface property.

In simple words: illumination tells us "how much light is at this point", and shading tells us "what color to paint this pixel".

Two main parts of illumination

| Part | What it means | What we need to know |
|---|---|---|
| Light source | The object that gives out light (sun, bulb) | Color and strength of the light, its position or shape, its direction, how it gets weaker with distance |
| Surface property | How the object reacts to the light | Color it reflects, how smooth or rough it is, which way it faces (normal), how much light it absorbs |

How the light comes back from a surface (Phong illumination model)
```
I = Ia.ka  +  Ip.kd.(N.L)  +  Ip.ks.(R.V)^n
    ambient    diffuse          specular

N = surface normal      L = direction to the light
R = reflected ray       V = direction to the viewer
```
- Ambient: soft light that comes from everywhere. It has no direction.
- Diffuse: light spread equally in all directions by a rough surface, such as paper.
- Specular: the bright spot on a shiny surface, such as metal or glass.

Types of lighting source
```
 Point light        Directional light      Spotlight         Area light

    \ | /             |  |  |  |             (*)            ==========
   -- * --            |  |  |  |             /|\            | | | | | |
    / | \             v  v  v  v            / | \           v v v v v v
 all directions     parallel rays         only a cone      a wide surface
```

| Source | How it gives light | Example |
|---|---|---|
| Ambient light | Same light everywhere, no fixed position | A room with light bouncing from the walls |
| Point light | From one point to all directions; weaker with distance | Small bulb |
| Directional light | Very far away, so the rays are parallel | Sun |
| Spotlight | From one point, but only inside a cone | Torch, stage light |
| Area (distributed) light | From a wide surface; makes soft shadows | Tube light, light panel |

Main shading methods
- Flat shading: one color for the whole polygon. It is fast, but the edges are visible.
- Gouraud shading: find the color at each corner and mix the colors inside the polygon. It is smooth, but can miss bright spots.
- Phong shading: mix the normals inside the polygon and find the light at every pixel. It gives the best highlights, but is the slowest.

Points to note
- The Phong illumination model (the formula) and Phong shading (mixing the normals) are two different things.
- Some books divide illumination into local (only direct light) and global (also light bouncing between objects, as in ray tracing). That is a way to classify models, not the two parts asked here.

# Frequency Domain Filtering (2)

## 1. How does Butterworth High pass Filter works? *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 674 (ET: N/A)]*

Answer: A `high-pass filter` in the frequency domain keeps the `high frequencies` — edges, fine detail and noise — and suppresses the `low frequencies`, which carry the smooth, slowly varying background. The result is a sharpened image with edges standing out.

   The Butterworth high-pass filter transfer function
   ```
                        1
      H(u,v) = ---------------------------
                1 + [ D0 / D(u,v) ]^(2n)
   ```
   ```
      D(u,v) = sqrt( (u - M/2)^2 + (v - N/2)^2 )
               the distance of the point (u,v) from the centre of the
               frequency rectangle

      D0 = cut-off frequency (the radius of the stop band)
      n  = order of the filter
   ```

   Behaviour
   ```
      D(u,v) = 0    ->  H = 0        the DC term is removed
      D(u,v) = D0   ->  H = 0.5      the half-power point
      D(u,v) >> D0  ->  H -> 1       high frequencies pass unchanged
   ```

   Response curve
   ```
      H(u,v)
        1 |                    _____________________
          |               ___/
      0.5 |............../....................... n = 4 (sharp)
          |          ___/
          |      ___/                              n = 1 (gentle)
        0 |____/________________________________ D(u,v)
          0        D0
   ```
   - The `order n` controls how sharp the transition is. A low n gives a gradual roll-off; a high n approaches the ideal brick-wall filter.

   How it is applied
   ```
      1. Read the image f(x,y)
      2. Multiply by (-1)^(x+y) to centre the spectrum
      3. Take the 2-D FFT  ->  F(u,v)
      4. Multiply point by point :  G(u,v) = H(u,v) . F(u,v)
      5. Take the inverse FFT
      6. Take the real part and multiply by (-1)^(x+y) again
      7. The result g(x,y) is the sharpened image
   ```

   ```
   Frequency-domain filtering - the whole pipeline

                     f(x,y)                                g(x,y)
   Input image  -->  [ 2-D FFT ]  -->  F(u,v)
                                          |
                                          |  multiply point by point
                                          v
                                   G(u,v) = H(u,v) . F(u,v)
                                          |                H(u,v) = the filter
                                          v                (here a Butterworth HPF)
                                   [ Inverse FFT ]  -->  Sharpened image

   The key idea: convolution in the SPATIAL domain becomes simple
   point-by-point MULTIPLICATION in the FREQUENCY domain. That is why
   a large filter mask is far cheaper to apply this way.
   ```

   Why Butterworth over the ideal filter
   - An `ideal` HPF cuts everything below D0 abruptly, which produces visible `ringing` in the spatial domain. Butterworth's response is `smooth and monotonic`, so ringing is greatly reduced (a `Gaussian` HPF removes it fully but cuts less sharply — Butterworth is the usual compromise).

   Uses
   - Sharpening and edge enhancement, removing slow illumination variation, medical/satellite image enhancement, and `homomorphic filtering`.

   - Since the DC term is zero, output loses average brightness and looks dark; a `high-frequency emphasis` filter (`H' = a + b.H(u,v)`) fixes this by retaining some low frequencies.

## 2. 7. (b) How does FFT modify an image? (4 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

Answer: The FFT (Fast Fourier Transform) does not change the image by itself. It turns the image from the spatial domain (pixels) into the frequency domain (a spectrum of frequencies). We then change chosen frequencies with a filter, and the inverse FFT turns the result back into a modified image: removing high frequencies blurs and smooths it, removing low frequencies sharpens it and shows edges.

What FFT is
- `FFT` is a fast algorithm to compute the Discrete Fourier Transform (`DFT`). It cuts the work from O(N^2) to O(N log N).
- Low frequencies = slow changes in brightness (smooth areas, overall shape).
- High frequencies = fast changes (edges, fine detail, noise).

How an image is modified with FFT

```
Input image f(x,y)
      |  FFT
      v
Spectrum F(u,v)   (shift so low frequencies sit in the centre)
      |  multiply by filter H(u,v)
      v
G(u,v) = H(u,v) . F(u,v)
      |  inverse FFT
      v
Output image g(x,y)
```

- Step 1: take the 2-D FFT of the image to get its spectrum.
- Step 2: multiply the spectrum by a filter mask (keep some frequencies, cut others).
- Step 3: take the inverse FFT to get the new image.

What changes in the image

| Filter in frequency domain | What it keeps | Effect on the image |
|---|---|---|
| Low-pass (ideal, Butterworth, Gaussian) | Low frequencies | Smooths, blurs, removes noise |
| High-pass | High frequencies | Sharpens, shows edges and fine detail |
| Band-reject / notch | All but chosen bands | Removes periodic noise (repeating stripes) |

Other uses
- Image compression: drop small high-frequency values and keep the rest (the idea behind JPEG, which uses the related DCT).
- Fast convolution: a big filter is faster as a multiplication in the frequency domain.

Points to note
- Multiplying in the frequency domain equals convolution in the spatial domain (the convolution theorem).
- An ideal (sharp-cut) low-pass filter causes "ringing" ripples around edges; Butterworth and Gaussian filters reduce this.

# Color Models (1)

## 1. (ক) বিভিন্ন Color model-এর নাম লিখুন। CMY color model-এর ব্যবহার কী? *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `colour model` is a mathematical way of describing a colour as a set of numbers, so a computer can store, transmit and reproduce it.

   Names of the main colour models
   - `RGB` (Red, Green, Blue) — additive; light is added, so full gives white, none gives black. Used by monitors, TVs, cameras, projectors (anything that emits light).
   - `CMY/CMYK` (Cyan, Magenta, Yellow, Key=black) — subtractive; wavelengths are removed with ink. Used by printers.
   - `HSV/HSI/HSB` (Hue, Saturation, Value/Intensity) — describes colour as people do; used in editing tools and colour pickers.
   - `YUV/YCbCr/YIQ` — separates luminance (Y, brightness) from chrominance (colour); used in TV broadcasting, JPEG/MPEG compression since the eye is more sensitive to brightness than colour.
   - `CIE XYZ / CIE Lab` — device-independent, based on human eye response; `Lab` is perceptually uniform; used as the reference for colour management.
   - `Grayscale` — a single intensity value (0-255) per pixel; used in medical imaging and document scanning.

   Use of the CMY colour model
   - Ink does not emit light; it `absorbs` some wavelengths and reflects the rest, so mixing is subtractive — its purpose is `colour printing`.
   ```
      Cyan    absorbs RED     ->  reflects green + blue
      Magenta absorbs GREEN   ->  reflects red + blue
      Yellow  absorbs BLUE    ->  reflects red + green

      Conversion from RGB:  C = 1-R,  M = 1-G,  Y = 1-B   (values normalised 0-1)
   ```
   - Printers actually use `CMYK`, not CMY: mixing all three inks gives a muddy dark brown rather than true black, wastes costly colour ink, and blurs black text needing perfect registration. A separate `K` (black) ink is added instead — cheaper and genuinely black (`black generation`/`under-colour removal`).
   - Consequence: a design bright on an RGB monitor looks duller printed, because the CMYK `gamut` is smaller than RGB's — so designers work in CMYK for print.

# Edge Detection (1)

## 1. What are the basic objectives of canny edge detection method? *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 674 (ET: N/A)]*

Answer: The `Canny edge detector` (John F. Canny, 1986) was designed around three mathematical objectives, which the algorithm's steps exist to satisfy.

   1. `Good detection` (low error rate) — find as many real edges as possible with as few false edges as possible. Achieved by smoothing with a `Gaussian filter` first, to remove noise that would otherwise be reported as edges.

   2. `Good localization` — the marked edge pixel must lie as close as possible to the centre of the true edge. Achieved by computing the gradient after smoothing, then `non-maximum suppression`, keeping only the pixel at the exact ridge.

   3. `Minimal response` (single response per edge) — a real edge is marked only once, not as a thick band. Achieved again by non-maximum suppression, thinning the ridge to one pixel wide.

   The five steps that implement these objectives
   ```
   The five steps of the Canny edge detector

   Input                                                            Final
   image --> 1. GAUSSIAN  --> 2. GRADIENT   --> 3. NON-MAXIMUM  -->  edges
             SMOOTHING        magnitude and     SUPPRESSION
             removes noise    direction         thins the ridge
                              (Sobel masks)     to 1 pixel
                                                     |
                                                     v
                                            4. DOUBLE THRESHOLDING
                                               strong / weak / none
                                                     |
                                                     v
                                            5. HYSTERESIS TRACKING
                                               keep a weak edge only if
                                               it touches a strong one
   ```
   ```
      1. Smooth with a Gaussian of standard deviation sigma  -> removes noise
      2. Compute the gradient, usually with Sobel masks

            G = sqrt(Gx^2 + Gy^2)        theta = arctan(Gy / Gx)

      3. Non-maximum suppression : along the gradient direction, keep a pixel
         only if it is larger than both its neighbours; otherwise set it to 0
      4. Double threshold : classify each surviving pixel

            G > T(high)              -> strong edge, definitely keep
            T(low) < G < T(high)     -> weak edge, keep only if connected
            G < T(low)               -> discard

      5. Hysteresis : keep a weak edge only if it touches a strong edge,
         directly or through a chain of weak ones
   ```

   - Hysteresis matters because a single threshold either breaks edges (too high) or lets noise through (too low); with two thresholds, strong evidence starts an edge and weak evidence is kept only where it connects to one. Usual ratio `T(high):T(low) = 2:1 or 3:1`.
   - Trade-off: a large `sigma` removes more noise but blurs/displaces edges; a small sigma keeps detail but lets noise through.

# Morphological Operations (1)

## 1. Define: (i) Erosion and Dilation; (ii) Opening and Closing. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 674 (ET: N/A)]*

Answer: `Morphological operations` process the `shape` of objects in a binary (or grayscale) image. Each one slides a small shape called a `structuring element (SE)` over the image and decides each output pixel from the neighbourhood the SE covers.

   (i) Erosion and Dilation

   `Erosion` — written `A (-) B`
   - Output pixel = 1 only if the SE fits `entirely inside` the object at that position (grayscale: `minimum` of the neighbourhood).
   - Effect: objects `shrink`, thin connections break, small isolated specks of noise disappear.
   ```
      Before erosion              After erosion (3x3 SE)
      0 0 0 0 0 0 0               0 0 0 0 0 0 0
      0 1 1 1 1 1 0               0 0 0 0 0 0 0
      0 1 1 1 1 1 0               0 0 1 1 1 0 0
      0 1 1 1 1 1 0               0 0 0 0 0 0 0
      0 0 0 0 0 0 0               0 0 0 0 0 0 0
      0 0 1 0 0 0 0               0 0 0 0 0 0 0   <- the lone speck is gone
   ```
   - Uses: removing salt noise, separating objects that touch, and finding the boundary by `A - erosion(A)`.

   `Dilation` — written `A (+) B`
   - Output pixel = 1 if the SE `overlaps` the object at all (grayscale: `maximum` of the neighbourhood).
   - Effect: objects `grow`, small holes and narrow gaps are filled, broken lines are joined.
   ```
      Before dilation             After dilation (3x3 SE)
      0 0 0 0 0                   0 1 1 1 0
      0 0 1 0 0                   1 1 1 1 1
      0 1 1 1 0        ->         1 1 1 1 1
      0 0 1 0 0                   1 1 1 1 1
      0 0 0 0 0                   0 1 1 1 0
   ```
   - Uses: filling small holes, bridging gaps in broken characters before OCR, and thickening thin features.
   - The two are `duals`: eroding the object is the same as dilating the background.

   (ii) Opening and Closing

   `Opening` — written `A o B = dilate( erode(A, B), B )`
   - `Erosion followed by dilation` with the same SE: erosion removes small objects/thin bridges, dilation restores survivors to roughly original size.
   - Effect: removes small objects, thin protrusions and narrow bridges while keeping larger objects' shape/size; smooths the outside of a contour.
   ```
      Two blobs joined by a thin neck  ->  opening separates them
      Small specks of noise            ->  opening removes them completely
   ```
   - Uses: removing salt noise, separating touching objects, size-based filtering.

   `Closing` — written `A . B = erode( dilate(A, B), B )`
   - `Dilation followed by erosion` with the same SE: dilation fills small holes/gaps, erosion shrinks the object back to original size.
   - Effect: fills small holes and narrow gaps and joins nearby objects, keeping overall size; smooths the inside of a contour.
   ```
      A letter with a broken stroke    ->  closing repairs it
      Small holes inside a shape       ->  closing fills them
   ```
   - Uses: removing pepper noise, closing gaps in broken text before OCR, filling small internal holes.

   Summary

   | Operation | Definition | Effect on object size | Removes |
   |---|---|---|---|
   | Erosion | SE must fit inside | Shrinks | Small objects, thin lines |
   | Dilation | SE must overlap | Grows | Small holes, gaps |
   | Opening | Erode then dilate | Roughly unchanged | Small objects, thin bridges, outward spikes |
   | Closing | Dilate then erode | Roughly unchanged | Small holes, narrow gaps, inward notches |

   - Both are `idempotent` (applying twice = applying once), so they are used as shape filters. `Top-hat = A - opening(A)` extracts small bright details; `bottom-hat = closing(A) - A` does the same for dark details — both correct uneven illumination.

   The two basic operations
   ![A binary image before and after erosion, the white foreground object shrinking as the structuring element removes boundary pixels](images/erosion-gfg.png)

   ***Erosion** shrinks the foreground: a pixel survives only if the structuring element fits entirely inside the object. It removes small specks of noise and thin connections — but also thins the object itself. (Diagram: GeeksforGeeks, "Erosion and Dilation of Images using OpenCV".)*

   ![A binary image before and after dilation, the white foreground object growing as the structuring element adds pixels around its boundary](images/dilation-gfg.png)

   ***Dilation** grows the foreground: a pixel is set if the structuring element touches the object anywhere. It fills small holes and joins broken parts — but also fattens the object. **Opening** = erosion then dilation (removes small noise, keeps the original size); **Closing** = dilation then erosion (fills small holes and gaps, keeps the original size). (Diagram: GeeksforGeeks, "Erosion and Dilation of Images using OpenCV".)*
