import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button, Card, Text, spacing } from '@/design-system';

import { adminRpc, useAdmin, type Json } from './api';
import { AdminAsync, Chips } from './components';
import { fmtDateTime, fmtInt, platformName } from './format';

/** Lo que la gente manda desde Ajustes → Ayuda. Los vistos salen de la lista de pendientes. */
export function Feedback() {
  const [list, setList] = useState<'open' | 'done'>('open');
  const done = list === 'done';
  const q = useAdmin('admin_feedback', { p_done: done });
  const qc = useQueryClient();
  const mark = useMutation({
    mutationFn: (id: number) => adminRpc('admin_feedback_done', { p_id: id, p_done: !done }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'admin_feedback'] }),
  });
  return (
    <AdminAsync query={q}>
      {(d) => (
        <View style={{ gap: spacing.md }}>
          <Chips
            options={[
              { id: 'open', label: `Pendientes (${fmtInt(d.open)})` },
              { id: 'done', label: 'Vistos' },
            ]}
            value={list}
            onChange={setList}
          />
          {mark.isError ? <Text color="danger">No se pudo guardar. Intenta de nuevo.</Text> : null}
          {d.items.length === 0 ? <Text color="textMuted">No hay mensajes.</Text> : null}
          {(d.items as Json[]).map((m) => (
            <Card key={m.id} style={{ gap: spacing.sm }}>
              <Text variant="caption">
                {m.kind === 'bug' ? '🐞 Error' : '💡 Mejora'} · {fmtDateTime(m.created_at)}
              </Text>
              <Text selectable>{m.message}</Text>
              <Text
                variant="caption"
                color="primarySoft"
                accessibilityRole="link"
                onPress={() => router.push(`/admin/user/${String(m.user_id)}` as Href)}
              >
                {[m.username ?? 'Sin nombre', platformName(m.platform), m.app_version, m.language]
                  .filter(Boolean)
                  .join(' · ')}
              </Text>
              <Button
                label={done ? 'Volver a pendientes' : 'Marcar como visto'}
                variant="secondary"
                loading={mark.isPending && mark.variables === m.id}
                disabled={mark.isPending}
                onPress={() => mark.mutate(m.id)}
              />
            </Card>
          ))}
        </View>
      )}
    </AdminAsync>
  );
}
