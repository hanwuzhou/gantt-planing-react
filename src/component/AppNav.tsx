import React from "react";
import { NavLink } from "react-router-dom";
import "./AppNav.scss";

/** 图标来自参考 HTML 4合一网络图引擎 _ network-planing-graph.html 中的 base64 */
const ICONS = {
  gantt:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAADZSURBVHgB7ZbRCcIwEIYvpQN0BFHom67kDG5QN3AFV9K3gpIRuoDGBBqIF4W7XEDR+6ChB03SpM3HD/DvmLRY9ZutA3fwtx2UYQ2Y4TKejtQOTVr4yQfB5IHFvAAyLR4gNNfxbKCAZb92wFxAAx9GXwD/A5O/uvlblmI5Dz/twN3BjjsAYjLutgeFAem8VzBkJDMl6RRUMGQkM2VL7RiaUkNGXplSRfR1JnxHDUNGbFqQdqCCISNqygxpJmRnQIw0E7IzIEaUCUsyIEZF9BOZ0IIAaSZUs4l5AB4mUq6f2ruIAAAAAElFTkSuQmCC",
  network:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAHpSURBVHgB7ZaxTgJBEIZnF7UiBmOiV55GjYUYfQOssNHE8ADwBuoTAE9ATLS3kopopMFGzjc4hFiAwrUWRgoo0NyNuwt33h1gAcgZc1/DzLEz8+/uzOUAfHxGZHVjOwkTIAAjsrC4pCwsSvD+9voAY0Dsjry2FSGEJAmBCHM19u+N0QmkNU1tugNXN8LYS5GqVx/Tg5LLshyic/PHAHjC3BAiKIiY1p4rSp8AXpxSUnQn4UGNWnlvuIDhIlbWw8XeZhwYBu6ZIqiVgu2c/8ZiMcjf5iF7lYVgMAg8ARcHP4Ipd090TxMi0rIEmUwGivdFkdteS9juHfGFJucX55DL5WAc4vE4JOIJYbdaLTg4PBB2vVoWtaltrbhnVVWtB+1WG8alpJYsmwvooZmG7QS2UsxNSpIE0WhUBKolIaZpfAR2WSNq9sTOHuBgul6tpExPlndYA+oNZob2o/viOgt3ha4IxLN6rXLiEMADyKx+7WqaJkH99KX2dAkunAKcxa2c6+EEJZDhIqyViAp+zhyZk0X6gsQ0MBGENo0OvRw0gk4Bg4tb+TZ3ZND1CCUoGwYo9hEcCy6ge20e4WlxH5//SXeuv99ubv+36lDwGM8F9H0PTItB3wOeMON+YCozT8T0J8W0T9rn7/MFpCrL+CA1t9gAAAAASUVORK5CYII=",
};

const NAV_ITEMS = [
  { path: "/", label: "甘特图", icon: ICONS.gantt, exact: true },
  { path: "/network-diagram", label: "4合一网络图", icon: ICONS.network, exact: false },
];

export const AppNav: React.FC = () => {
  return (
    <nav className="app-nav">
      <div className="app-nav__inner">
        <div className="app-nav__brand">计划与网络图</div>
        <div className="app-nav__links">
          {NAV_ITEMS.map(({ path, label, icon, exact }) => (
            <NavLink
              key={path}
              to={path}
              exact={exact}
              activeClassName="app-nav__link--active"
              className="app-nav__link"
            >
              <img src={icon} alt="" className="app-nav__icon" />
              <span className="app-nav__label">{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};
