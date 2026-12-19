import { useGetUsersQuery } from '../../api/usersApi';

const HomePage = () => {
  useGetUsersQuery();

  return (
    <p>Travel OS</p>
  );
};

export default HomePage;
