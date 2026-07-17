export interface GalleryItem {
  id: string;
  title: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Front Yard Renovation",
    before:
      "https://images.unsplash.com/photo-1602868587027-096e7ad20b8c?auto=format&fit=crop&w=1000&q=80",
    after:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    beforeAlt: "Overgrown, patchy front yard before renovation",
    afterAlt: "Manicured front yard with fresh sod and trimmed beds after renovation",
  },
  {
    id: "g2",
    title: "Backyard Patio Build",
    before:
      "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?auto=format&fit=crop&w=1000&q=80",
    after:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
    beforeAlt: "Bare dirt backyard before patio installation",
    afterAlt: "Finished stone paver patio with seating area after installation",
  },
  {
    id: "g3",
    title: "Garden Bed Refresh",
    before:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1000&q=80",
    after:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80",
    beforeAlt: "Weedy, neglected garden bed before refresh",
    afterAlt: "Colorful, layered garden bed after professional planting",
  },
];
