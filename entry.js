import { createUniver, LocaleType, mergeLocales } from '@univerjs/presets';
import { UniverSheetsCorePreset } from '@univerjs/preset-sheets-core';
import sheetsCoreEnUS from '@univerjs/preset-sheets-core/locales/en-US';
import { UniverSheetsDataValidationPreset } from '@univerjs/preset-sheets-data-validation';
import dataValidationEnUS from '@univerjs/preset-sheets-data-validation/locales/en-US';
import '@univerjs/preset-sheets-core/lib/index.css';
import '@univerjs/preset-sheets-data-validation/lib/index.css';

window.DoggyUniver = {
  version: '1.0.0',
  createUniver,
  LocaleType,
  mergeLocales,
  UniverSheetsCorePreset,
  UniverSheetsDataValidationPreset,
  locales: { enUS: mergeLocales(sheetsCoreEnUS, dataValidationEnUS) },
};
