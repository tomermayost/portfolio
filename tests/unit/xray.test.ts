import { describe, expect, it } from 'vitest';
import { getXrayScenes } from '@/lib/xray';

describe('engineering x-ray scene builder', () => {
  it('builds four localized scenes with valid trailing-slash links and stack plates in English and Hebrew', () => {
    const enScenes = getXrayScenes('en');
    const heScenes = getXrayScenes('he');

    expect(enScenes).toHaveLength(4);
    expect(heScenes).toHaveLength(4);
    expect(enScenes.map((s) => s.slug)).toEqual([
      'factory-incident-tracking',
      'handover-protocol',
      'ai-smart-router',
      'pdf2musescore',
    ]);

    expect(enScenes[0]?.href).toMatch(/\/en\/projects\/factory-incident-tracking\/$/);
    expect(heScenes[0]?.href).toMatch(/\/he\/projects\/factory-incident-tracking\/$/);
    expect(enScenes[1]?.light).toBe(true);
    expect(enScenes[0]?.light).toBe(false);

    for (const scene of [...enScenes, ...heScenes]) {
      expect(scene.shot).toMatch(/\.webp$/);
      expect(scene.plates.length).toBeGreaterThanOrEqual(3);
      for (const plate of scene.plates) {
        expect(plate.name.length).toBeGreaterThan(0);
        expect(plate.tech.length).toBeGreaterThan(0);
      }
    }
  });
});
