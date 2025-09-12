"use client";

import { Button } from "@/components/ui/button";
import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import useUser from "@/app/hook/useUser";

export default function HomeButton() {
    const [loading, setLoading] = useState(false);
    const { data } = useUser();
    const [isAuth, setAuth] = useState(false);
    const [isAdmin, setAdmin] = useState(false);
    const [isUser, setUser] = useState(false);
    const [isDriver, setDriver] = useState(false);

    useEffect(() => {
        if (data?.id) {
            setAuth(true);
            setAdmin(data?.master_role?.role_name === "GA_ADMIN" || data?.master_role?.role_name === "superadmin");
            setUser(data?.master_role?.role_name === "user");
            setDriver(data?.master_role?.role_name === "driver");
        }
    }, [data]);

    if (!data) return <p>Loading user data...</p>; // ✅ Prevent rendering before data is available
    
    return (
        <div>
            {loading ? (
                <Button disabled>
                    Proceed to App <Loader2 className="animate-spin" />
                </Button>
            ) : isAuth && isAdmin ? (
                <Link href="/admin/home">
                    <Button onClick={() => setLoading(true)}>
                        Proceed to App <ArrowRight />
                    </Button>
                </Link>
            ) : isAuth && isUser ? (
                <Link href="/user/home">
                    <Button onClick={() => setLoading(true)}>
                        Proceed to App <ArrowRight />
                    </Button>
                </Link>
            ) : isAuth && isDriver ? (
                <Link href="/driver/home">
                    <Button onClick={() => setLoading(true)}>
                        Proceed to App <ArrowRight />
                    </Button>
                </Link>
            ) : isAuth && !isAdmin ? (
                <p>Please ask your system administrator to assign your account role!</p>
            ) : <div></div>}
        </div>
    );
}
