// Each rectangle bounds a painting on one of the two white illustration sheets.
// Fit its natural proportions inside the same print block used by the line art.
window.mapEdition = (() => {
  const campus = new Image(),
    objects = new Image();
  const paintings = {
    包子: [objects, 25, 45, 464, 437],
    面包: [objects, 516, 80, 502, 377],
    书包: [objects, 1070, 0, 414, 483],
    学习: [objects, 0, 562, 508, 432],
    上学: [objects, 518, 516, 503, 498],
    开学: [objects, 1118, 519, 322, 496],
    小学: [campus, 0, 27, 429, 357],
    小学生: [campus, 444, 5, 316, 409],
    中学: [campus, 823, 34, 431, 357],
    中学生: [campus, 16, 419, 332, 415],
    大学: [campus, 408, 435, 435, 391],
    大学生: [campus, 909, 412, 331, 427],
    学校: [campus, 0, 870, 432, 377],
    学生: [campus, 437, 842, 369, 411],
    同学: [campus, 810, 856, 444, 397],
  };

  async function load() {
    campus.src = "watercolor/campus.png";
    objects.src = "watercolor/objects.png";
    await Promise.all([campus.decode(), objects.decode()]);
  }

  function paint(word, x, y, scale, rotation) {
    const [image, sx, sy, w, h] = paintings[word];
    const fit = Math.min(219 / w, 197 / h);
    group(x, y, scale, rotation, () => {
      // White areas of each wash take on the stage's paper tone.
      c.globalCompositeOperation = "multiply";
      c.imageSmoothingQuality = "high";
      c.drawImage(image, sx, sy, w, h, (-w * fit) / 2, (-h * fit) / 2, w * fit, h * fit);
    });
  }
  return { title: "New HSK 2", load, paint };
})();
