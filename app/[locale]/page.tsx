import { locale } from 'next/root-params';
import { testAction } from './actions';

export default async function Home() {
  const localeValue = await locale();
  return (
    <div>
      <button onClick={testAction}>Test Action from {localeValue}</button>
    </div>
  );
}
