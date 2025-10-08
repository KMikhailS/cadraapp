import type { FunctionComponent } from "react";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { useState } from "react";
import { useNavigate } from "react-router";

const HamburgerMenu: FunctionComponent = () => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const navigate = useNavigate();
    const open = Boolean(anchorEl);

    const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleMenuItemClick = (action: string) => {
        handleMenuClose();

        switch (action) {
            case 'Поиск':
                navigate('/search');
                break;
            case 'Статистика':
                navigate('/statistics');
                break;
            case 'Профиль':
                navigate('/profile');
                break;
            case 'Тарифы':
                navigate('/subscription');
                break;
            case 'Выход':
                navigate('/');
                break;
        }
    };

    return (
        <>
            <IconButton
                onClick={handleMenuClick}
                sx={{ color: "#000" }}
            >
                <MenuIcon sx={{ fontSize: 40 }} />
            </IconButton>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleMenuClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
            >
                <MenuItem onClick={() => handleMenuItemClick('Поиск')}>Поиск</MenuItem>
                <MenuItem onClick={() => handleMenuItemClick('Статистика')}>Статистика</MenuItem>
                <MenuItem onClick={() => handleMenuItemClick('Профиль')}>Профиль</MenuItem>
                <MenuItem onClick={() => handleMenuItemClick('Тарифы')}>Тарифы</MenuItem>
                <MenuItem onClick={() => handleMenuItemClick('Выход')}>Выход</MenuItem>
            </Menu>
        </>
    );
};

export default HamburgerMenu;
