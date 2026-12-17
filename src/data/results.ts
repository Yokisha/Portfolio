export type Source = 'paper' | 'repository'

export const retinaScores: Record<Source, { model: string; f1: number; iou: number }[]> = {
  paper: [
    { model: 'U-Net', f1: 0.8246, iou: 0.7599 },
    { model: 'U-Net++', f1: 0.8432, iou: 0.7925 },
    { model: 'Y-Net', f1: 0.8651, iou: 0.8142 },
  ],
  repository: [
    { model: 'U-Net', f1: 0.8038, iou: 0.6719 },
    { model: 'U-Net++', f1: 0.8153, iou: 0.6882 },
    { model: 'Y-Net', f1: 0.81, iou: 0.6809 },
  ],
}

export type Recipe = 'plain' | 'stain'

export const tissueSummary: Record<Recipe, { accuracy: number; coverage: number }> = {
  plain: { accuracy: 86.9, coverage: 77.1 },
  stain: { accuracy: 92.9, coverage: 90.0 },
}

type Pair = { same: number; external: number }

export const tissueCoverage: ({ tissue: string } & Record<Recipe, Pair>)[] = [
  { tissue: 'Cancer-associated stroma', plain: { same: 87.6, external: 16.9 }, stain: { same: 87.6, external: 53.2 } },
  { tissue: 'Debris', plain: { same: 89.5, external: 40.4 }, stain: { same: 92.9, external: 83.8 } },
  { tissue: 'Smooth muscle', plain: { same: 95.6, external: 59.3 }, stain: { same: 92.8, external: 70.8 } },
  { tissue: 'Mucus', plain: { same: 95.6, external: 72.0 }, stain: { same: 95.8, external: 90.9 } },
  { tissue: 'Normal mucosa', plain: { same: 92.9, external: 72.2 }, stain: { same: 92.4, external: 92.3 } },
  { tissue: 'Adipose', plain: { same: 98.6, external: 76.8 }, stain: { same: 98.8, external: 97.5 } },
  { tissue: 'Lymphocytes', plain: { same: 98.8, external: 79.8 }, stain: { same: 98.6, external: 98.9 } },
  { tissue: 'Cancer epithelium', plain: { same: 93.4, external: 88.9 }, stain: { same: 95.6, external: 90.3 } },
  { tissue: 'Background', plain: { same: 99.6, external: 100 }, stain: { same: 99.8, external: 100 } },
]
