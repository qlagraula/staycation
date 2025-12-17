import "./header.scss"

import { orpc } from "@/utils/orpc"
import { useQuery } from "@tanstack/react-query"
import { StaycationLogo } from "./staycation-logo"

export const Header = () => {
  const user = useQuery(orpc.user.getById.queryOptions({ input: { id: 1 } }))

  return (
    <div className="header">
      <StaycationLogo />
      {user.data && (
        <div className="header__user">Welcome, {user.data.firstName}!</div>
      )}
    </div>
  )
}
