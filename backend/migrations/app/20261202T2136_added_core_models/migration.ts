#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/5f695fe1c2fd172d9cdbf9a3057ffc55a982cb75e3be917bc4a82183c4cc83b7/contract';
import endContract from '../../snapshots/5f695fe1c2fd172d9cdbf9a3057ffc55a982cb75e3be917bc4a82183c4cc83b7/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'analysis',
        columns: [
          col('aiModel', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('confidenceScore', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('edgeCases', 'text[]', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('impactScore', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('primaryDirection', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('primaryInstrument', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('promptVersion', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reasoning', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('storyId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('xFactor', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'analysis_edgeCases_elem_not_null_6872ae84',
            sql`array_position("edgeCases", NULL) IS NULL`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'article',
        columns: [
          col('content', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fetchedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('publishedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('sourceId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('storyId', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('urlHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'news_analyses',
        columns: [
          col('direct_effect', 'character varying(20)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 20 } },
          }),
          col('direct_impact', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('event', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('gemini_confidence', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('news_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('reasoning', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
        ],
        constraints: [primaryKey(['news_id'], { name: 'news_anaylses_pkey' })],
      }),
      this.createTable({
        schema: 'public',
        table: 'scenario',
        columns: [
          col('analysisId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('direction', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('instrument', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('probability', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('reasoning', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'source',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('lastFetchedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'story',
        columns: [
          col('analysisStatus', 'text', {
            notNull: true,
            default: lit('pending'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('analyzedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('confidenceScore', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('consistency', 'text', {
            notNull: true,
            default: lit('single_source'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('direction', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('firstSeenAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('headline', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('impactScore', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('lastSeenAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('primaryInstrument', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('sourceCount', 'int4', {
            notNull: true,
            default: lit(1),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'users',
        columns: [
          col('email', 'character varying(255)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('name', 'character varying(255)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('user_id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['user_id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'article',
        constraint: 'article_urlHash_key',
        columns: ['urlHash'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'source',
        constraint: 'source_name_key',
        columns: ['name'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'analysis',
        index: 'analysis_storyId_idx_cd452158',
        columns: ['storyId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'article',
        index: 'article_publishedAt_idx_36121b91',
        columns: ['publishedAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'article',
        index: 'article_sourceId_idx_d92a2571',
        columns: ['sourceId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'article',
        index: 'article_storyId_idx_cd452158',
        columns: ['storyId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'scenario',
        index: 'scenario_analysisId_idx_11b47406',
        columns: ['analysisId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'story',
        index: 'story_analysisStatus_idx_47d2f905',
        columns: ['analysisStatus'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'story',
        index: 'story_lastSeenAt_idx_b69845da',
        columns: ['lastSeenAt'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'analysis',
        foreignKey: {
          name: 'analysis_storyId_fkey',
          columns: ['storyId'],
          references: { schema: 'public', table: 'story', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'article',
        foreignKey: {
          name: 'article_sourceId_fkey',
          columns: ['sourceId'],
          references: { schema: 'public', table: 'source', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'article',
        foreignKey: {
          name: 'article_storyId_fkey',
          columns: ['storyId'],
          references: { schema: 'public', table: 'story', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'scenario',
        foreignKey: {
          name: 'scenario_analysisId_fkey',
          columns: ['analysisId'],
          references: { schema: 'public', table: 'analysis', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
