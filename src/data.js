// Sample data for the demo. The two alternative prices (Lime Putty and
// Heritage Lime Mortar) are placeholders written for this demo.

export const project = {
  name: 'Old Town Apartment "B"',
  location: 'Vieux Nice, France',
};

export const statusLabels = {
  approved: 'Approved',
  pending: 'Pending review',
  flagged: 'Flagged',
};

export const materials = [
  {
    id: 1,
    element: 'Interior Vault',
    name: 'Artisanal Lime Wash',
    quantity: 120,
    unit: 'L',
    unitPrice: 42,
    artisan: 'L. Petit',
    status: 'approved',
  },
  {
    id: 2,
    element: 'Structural Beam',
    name: 'Reclaimed Chestnut',
    quantity: 18,
    unit: 'units',
    unitPrice: 850,
    artisan: 'J. Dupont',
    status: 'approved',
  },
  {
    id: 3,
    element: 'Masonry Mortar',
    name: 'Portland Cement',
    quantity: 50,
    unit: 'bags',
    unitPrice: 14.5,
    artisan: 'M. Blanc',
    status: 'flagged',
    reason:
      'Portland cement does not let moisture escape. It traps water inside 18th-century limestone, which can make the stone crack and flake. This building needs lime-based mortar.',
  },
  {
    id: 4,
    element: 'Floor Tiles',
    name: 'Terracotta (handmade)',
    quantity: 45,
    unit: 'sq m',
    unitPrice: 125,
    artisan: 'L. Petit',
    status: 'pending',
  },
];

export const substitutes = [
  {
    id: 'st-astier',
    name: 'St. Astier Natural Hydraulic Lime',
    unitPrice: 42,
    note: 'Breathes well with 18th-century limestone. Premium pick.',
    recommended: true,
  },
  {
    id: 'lime-putty',
    name: 'Artisanal Lime Putty',
    unitPrice: 38,
    note: 'Traditional lime. Local pick.',
  },
  {
    id: 'heritage-mortar',
    name: 'Traditional Heritage Lime Mortar',
    unitPrice: 31,
    note: 'Traditional lime. Lowest cost.',
  },
];
