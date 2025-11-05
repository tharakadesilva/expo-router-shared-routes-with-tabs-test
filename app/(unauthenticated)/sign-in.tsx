import { AuthContext } from "@/providers/auth-context";
import { Link } from "expo-router";
import { useContext } from "react";
import { Button, Text, View } from "react-native";

export default function Index() {
    const { signIn } = useContext(AuthContext);
    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Text>Sign in</Text>
            <Link href="/legal/privacy">Privacy</Link>
            <Button title="Sign in" onPress={() => signIn()} />
        </View>
    );
}