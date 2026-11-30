import type { ProjectGalleryItem } from "@/data/projects";

export const drawingArchive: ProjectGalleryItem[] = [
  ["drawing-01", "Visual research connecting bodily transformation, reality, and dreams"],
  ["drawing-02", "Guppy drawings, digital figures, and the original written project statement"],
  ["drawing-03", "Three colored-pencil studies of figures, containers, and everyday objects"],
  ["drawing-04", "A sequence of pencil and color studies exploring organic forms within framed spaces"],
  ["drawing-05", "Photographic and object-based study with the original text about seeing and belief"],
  ["drawing-06", "Paintings of a hand and a curled figure within a blue vessel"],
  ["drawing-07", "A series of paintings exploring the body, enclosure, and isolation"],
  ["drawing-08", "Drawings of a forest and bodies contained within everyday vessels"],
  ["drawing-09", "Pencil and colored-pencil studies of an interior, organic forms, and a seated figure"],
  ["drawing-10", "Four oil-painted portraits with fragmented faces and bodies"],
  ["drawing-11", "A painting of a curled body with layered fragments and exposed anatomy"],
  ["drawing-12", "A still-life painting combining a large organic form, a cup, a bottle, and fruit"],
].map(([file, alt], index) => ({
  src: `/archive/${file}.webp`,
  alt,
  caption: `Drawing, painting & photo documentation · Archive sheet ${String(index + 1).padStart(2, "0")}`,
}));

export const exhibitionArchive: ProjectGalleryItem[] = [
  ["exhibition-01", "Exhibition poster featuring Seonghyeon Lee and NJ Eunchae Won"],
  ["exhibition-02", "Exhibition entrance and installation seen through the glass facade"],
  ["exhibition-03", "Street view of the exhibition space with screens and visitors inside"],
  ["exhibition-04", "Window view of the exhibition installation and cocoon controller"],
  ["exhibition-06", "Vertical display and physical cocoon controller in the exhibition"],
  ["exhibition-07", "A visitor playing with the handmade cocoon controller in front of a screen"],
  ["exhibition-08", "A visitor holding and trying the cocoon controller"],
  ["exhibition-09", "Written play instructions beside the handmade controller"],
  ["exhibition-11", "The cocoon-shaped controller modeled in a 3D workspace"],
  ["exhibition-12", "Alternate 3D view of the cocoon controller model"],
  ["exhibition-13", "Organic surface and relief exploration in a modeling workspace"],
  ["exhibition-14", "Front view of the organic relief model"],
  ["exhibition-15", "Close detail of an organic relief and central circular opening"],
  ["exhibition-16", "Multiple views of the modeled controller surface"],
  ["exhibition-17", "Pink organic controller form with its input elements in a 3D workspace"],
  ["exhibition-18", "Side view of the pink controller model and inputs"],
  ["exhibition-19", "Controller construction model showing its internal arrangement"],
  ["exhibition-20", "Open cocoon controller with wiring, circuit board, and green input button"],
  ["exhibition-21", "Handmade controller connected to a computer during fabrication"],
].map(([file, alt], index) => ({
  src: `/archive/${file}.webp`,
  alt,
  caption: `Exhibition & process documentation · ${String(index + 1).padStart(2, "0")}`,
}));
