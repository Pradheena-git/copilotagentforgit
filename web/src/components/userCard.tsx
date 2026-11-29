export default function userCard({ id }) {
  fetch(`/api/v1/users/${id}`).then(r => r.json());
  return <div onClick={() => {}}>User</div>;
}
