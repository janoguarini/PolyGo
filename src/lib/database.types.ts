/**
 * Alias de filas usados por la app, sobre los tipos generados por Supabase (database.generated.ts).
 * Los CHECK de Postgres llegan como `string`; los valores permitidos que la UI elige se tipan aparte.
 */
import type { Database as GeneratedDatabase, Tables } from './database.generated';

type GeneratedFunctions = GeneratedDatabase['public']['Functions'];

/** Marca argumentos de una función como «también acepta null» sin cambiar si son opcionales. */
type NullableArgs<
  F extends keyof GeneratedFunctions,
  K extends keyof GeneratedFunctions[F]['Args'],
> = Omit<GeneratedFunctions[F], 'Args'> & {
  Args: Omit<GeneratedFunctions[F]['Args'], K> & {
    [P in keyof Pick<GeneratedFunctions[F]['Args'], K>]: GeneratedFunctions[F]['Args'][P] | null;
  };
};

/**
 * Argumentos que la app manda en null A PROPÓSITO (el generador no marca los parámetros de funciones
 * como nullable): null = sacar el ítem puesto, desde siempre, ranking global, versión o plataforma
 * desconocida. Se corrigen acá para que database.generated.ts se pueda regenerar tal cual.
 */
type NullableFunctionArgs = {
  app_client_status: NullableArgs<
    'app_client_status',
    'p_app_version' | 'p_platform' | 'p_curriculum_api'
  >;
  equip_cosmetic: NullableArgs<'equip_cosmetic', 'p_item_id'>;
  get_competitive_stats: NullableArgs<'get_competitive_stats', 'p_days'>;
  get_leaderboard: NullableArgs<'get_leaderboard', 'p_language_code'>;
  get_my_leaderboard_entry: NullableArgs<'get_my_leaderboard_entry', 'p_language_code'>;
};

export type Database = Omit<GeneratedDatabase, 'public'> & {
  public: Omit<GeneratedDatabase['public'], 'Functions'> & {
    Functions: Omit<GeneratedFunctions, keyof NullableFunctionArgs> & NullableFunctionArgs;
  };
};

export type ProfileRow = Tables<'profiles'>;
export type UserSettingsRow = Tables<'user_settings'>;
export type PlayerRatingRow = Tables<'player_ratings'>;
export type RatingHistoryRow = Tables<'rating_history'>;
export type SeasonRow = Tables<'seasons'>;
export type LanguageRow = Tables<'languages'>;

/** Valores del CHECK de user_settings.profile_visibility. */
export type ProfileVisibility = 'public' | 'friends' | 'private';
