export type Asset = {
  src: string;
  name: string;
  width: number;
  height: number;
  kind: "image" | "video";
  /** poster image for videos */
  poster?: string;
};

export type BeforeAfterPair = { name: string; before: Asset; after: Asset };
