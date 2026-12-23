export type User = {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
};

export default function UserCard({ user }: { user: User }) {
  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.company.name}</p>
    </div>
  );
}
