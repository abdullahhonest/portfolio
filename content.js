/* ===== محتوى الموقع | Site content =====
   عشان تضيف فيديو: حط الملف في فولدر videos وضيف سطر جديد في works (من غير حد أقصى).
   kind:"reel" = ريل عمودي (3 في الصف)  |  kind:"long" = فيديو طويل (2 في الصف)
   عشان تضيف تقييم: حط الصورة أو التسجيل في فولدر reviews وضيف سطر في testi.
   kind: "image" أو "audio" أو "video"  |  name = اسم العميل (اختياري)  |  photo = صورة العميل (اختياري)
   عشان تمسح حاجة: امسح السطر بتاعها (أو حط قبله //) وامسح الملف من الفولدر.
*/
window.SITE = {
  intro: "videos/intro.mp4",
  works: [
    { kind: "reel", url: "videos/reel-1.mp4" },
    { kind: "reel", url: "videos/reel-2.mp4" },
    { kind: "reel", url: "videos/reel-3.mp4" },
    { kind: "reel", url: "videos/reel-4.mp4" },
    { kind: "reel", url: "videos/reel-5.mp4" },
    { kind: "long", url: "videos/long-1.mp4" },
    { kind: "reel", url: "videos/reel-6.mp4" },
    { kind: "reel", url: "videos/reel-7.mp4" }
  ],
  /* عناوين اختيارية تحت سلايدرات قبل/بعد بالترتيب (سيبها فاضية لو مش عايز). */
  baTitles: ["ELVA", "Smile Dental", "DONO"],
  /* مسارات صور الكامبينز (قبل/بعد) بالترتيب */
  ba: [{"before": "ba/1-before.jpg", "after": "ba/1-after.jpg"}, {"before": "ba/2-before.jpg", "after": "ba/2-after.jpg"}, {"before": "ba/3-before.jpg", "after": "ba/3-after.jpg"}],
  /* ثامبنيلز: img = الصورة، logo = لوجو العميل (اختياري)، name = الاسم اللي يظهر تحتها. الصور في فولدر thumbs */
  thumbs: [
    { img: "thumbs/1.jpg", logo: "thumbs/1-logo.jpg", name: "Thumbnails Atro" },
    { img: "thumbs/2.jpg", logo: "thumbs/2-logo.jpg", name: "Thumbnails Atro" },
    { img: "thumbs/3.jpg", logo: "thumbs/3-logo.jpg", name: "Thumbnails Atro" },
    { img: "thumbs/4.jpg", logo: "thumbs/4-logo.jpg", name: "Maherco" },
    { img: "thumbs/5.jpg", name: "Verified client" },
    { img: "thumbs/6.jpg", name: "Verified client" }
  ],
  /* شكل مقدمة السكرول: "timeline" (الجديد) أو "classic" (القديم: مشهد الجبال). غيّر الكلمة بس وارفع الملف. */
  introStyle: "timeline",
  testi: [
    { kind: "image", name: "", photo: "", url: "reviews/review-1.webp" },
    { kind: "image", name: "", photo: "", url: "reviews/review-2.webp" }
  ]
};
