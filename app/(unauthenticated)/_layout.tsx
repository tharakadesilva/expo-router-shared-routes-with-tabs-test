import { AuthContext } from "@/providers/auth-context";
import { Redirect, Stack } from "expo-router";
import { useContext } from "react";

export default function Layout() {
    const { isAuthenticated } = useContext(AuthContext);
    if (isAuthenticated) {
        return <Redirect href="/" />
    }
    return <Stack />
}
