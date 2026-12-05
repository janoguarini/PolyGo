import { Redirect, useLocalSearchParams } from 'expo-router';

/** Link de sala (polygo://room/<código>): entra directo a la sala con ese código. */
export default function RoomLink() {
  const { code } = useLocalSearchParams<{ code: string }>();
  return <Redirect href={{ pathname: '/party', params: { code: (code ?? '').toUpperCase() } }} />;
}
