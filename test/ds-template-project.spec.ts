// @license
// Copyright (c) 2025 Rljson
//
// Use of this source code is governed by terms that can be
// found in the LICENSE file in the root of this package.

import { describe, expect, it } from 'vitest';

import { DsTemplateProject } from '../src/ds-template-project';

describe('DsTemplateProject', () => {
  it('should validate a template', () => {
    const templateProject = DsTemplateProject.example;
    expect(templateProject).toBeDefined();
  });
});
