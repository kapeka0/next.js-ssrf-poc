import { sensitiveAction } from './actions';

export default function Dashboard() {
  return (
    <form action={sensitiveAction}>
      <input name="data" defaultValue="secret" />
      <button type="submit">Submit</button>
    </form>
  );
}
