import "@/styles/header.scss";

import { StaycationLogo } from "./staycation-logo";
import { useQuery } from "@tanstack/react-query";
import { orpc } from "@/utils/orpc";

export const Header = () => {
  const user = useQuery(orpc.user.getById.queryOptions({ input: { id: 1 } }));

  return (
    <div className="header">
      <StaycationLogo />
      {user.data && <div className="header__user">Welcome, {user.data.firstName}!</div>}
    </div>
  );
};
