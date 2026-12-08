const SAMPLES_MANIFEST = [
  {
    "id": "sample_1",
    "title": "Tile 1: Kelowna, smoke haze and edge clouds",
    "desc": "Smoke haze across the tile, with cumulus clouds along the edge.",
    "orig": "samples/sample_1_orig.jpg",
    "consensus": "samples/sample_1_consensus.jpg",
    "sam": "samples/sample_1_sam.jpg",
    "omni": "samples/sample_1_omni.jpg",
    "metrics": {
      "sam": 12.57,
      "omni": 16.96,
      "consensus": 10.34
    }
  },
  {
    "id": "sample_2",
    "title": "Tile 2: Kelowna, dense cumulus field",
    "desc": "Many separate cumulus clouds, so there are lots of cloud edges to get right.",
    "orig": "samples/sample_2_orig.jpg",
    "consensus": "samples/sample_2_consensus.jpg",
    "sam": "samples/sample_2_sam.jpg",
    "omni": "samples/sample_2_omni.jpg",
    "metrics": {
      "sam": 99.94,
      "omni": 89.47,
      "consensus": 89.41
    }
  },
  {
    "id": "sample_3",
    "title": "Tile 3: Yellowknife, clear ground and lakes",
    "desc": "Almost no cloud: roads, boreal forest and lakes. OmniCloudMask finds no cloud, but SAM marks 84.5% of the tile as cloud. The consensus drops it because OCM disagrees.",
    "orig": "samples/sample_3_orig.jpg",
    "consensus": "samples/sample_3_consensus.jpg",
    "sam": "samples/sample_3_sam.jpg",
    "omni": "samples/sample_3_omni.jpg",
    "metrics": {
      "sam": 84.52,
      "omni": 0.0,
      "consensus": 0.0
    }
  },
  {
    "id": "sample_4",
    "title": "Tile 4: Yellowknife, heavy overcast and smoke plume",
    "desc": "Thick cloud next to a wildfire smoke plume, to see whether the methods can tell them apart.",
    "orig": "samples/sample_4_orig.jpg",
    "consensus": "samples/sample_4_consensus.jpg",
    "sam": "samples/sample_4_sam.jpg",
    "omni": "samples/sample_4_omni.jpg",
    "metrics": {
      "sam": 99.28,
      "omni": 95.84,
      "consensus": 95.14
    }
  }
];
