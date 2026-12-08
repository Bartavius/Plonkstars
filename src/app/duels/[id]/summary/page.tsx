"use client";
import ProtectedRoutes from "@/app/ProtectedRoutes";
import Loading from "@/components/loading";
import api from "@/utils/api";
import { useCurrentUser } from "@/utils/useCurrentUser";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useDuelsSocket from "../../duelsSocket";
import DuelsSummary from "@/components/game/duels/summary/summary";
import "./page.css";

// http://localhost:3000/duels/c30c33d3-0578-4e6e-adec-13a4640a14f3/summary

export default function DuelsSummaryPage() {
    const router = useRouter();
    const [locations, setLocations] = useState<{lat:number,lng:number}[]>([]);
    const [teams, setTeams] = useState<{[key: string]: any}>({});
    const [users, setUsers] = useState<{[key: string]: any}>({});
    const [teamGuesses, setTeamGuesses] = useState<{[key: string]: any}>({});
    const [teamHP, setTeamHP] = useState<{[key: string]: any}>({});
    const [loading, setLoading] = useState<boolean>(true);
    const [state, setState] = useState<string>();
    const { username, loaded: userLoaded } = useCurrentUser();
    const thisUser = username ?? "";
    const [startHP, setStartHP] = useState<number>(0);
    const [view, setView] = useState<'team'|'round'>('team');

    const params = useParams();
    const id = typeof params.id === "string" ? params.id : "";

    useEffect(() => {
        async function fetchData() {
            const state = await api.get(`/game/state?id=${id}`)
            setState(state.data.state);

            const res = await api.get(`/game/summary?id=${id}`);
            setLocations(res.data.rounds);
            setStartHP(res.data.start_hp);

            const teams = res.data.teams.reduce((acc: any, item: any) => {
                acc[item.team.id] = item.team;
                return acc;
            },{});
            setTeams(teams);

            const teamGuesses = res.data.teams.reduce((acc: any, item: any) => {
                acc[item.team.id] = item.rounds.map((round: any) => round.guesses);
                return acc;
            },{});
            setTeamGuesses(teamGuesses);

            const teamHP = res.data.teams.reduce((acc: any, item: any) => {
                acc[item.team.id] = item.rounds.map((round: any) => round.hp);
                return acc;
            },{});
            setTeamHP(teamHP);

            const userMap = res.data.teams.reduce((acc: any, item: any) => {
                item.team.members.forEach((member: string) => {
                    acc[member] = {"team": item.team.id};
                });
                return acc;
            },{});
            const usersQuery = res.data.teams.reduce((acc: any, item: any) => {
                acc += "&username=" + item.team.members.join("&username=");
                return acc;
            },"");
            const avatars = await api.get(`/account/avatar?${usersQuery}`);
            avatars.data.forEach((avatar: any) => {
                userMap[avatar.username] = {...userMap[avatar.username], ...avatar};
            });
            setUsers(userMap);

            setLoading(false);
        }
        fetchData();
    }, []);
    
    const socket = useDuelsSocket({id,state});
    if(loading || !userLoaded) {
        return <Loading/>;
    }
    return (
        <ProtectedRoutes>
            <DuelsSummary
                users={users}
                thisUser={thisUser}
                startHP={startHP}
                teams={teams}
                teamHP={teamHP}
                teamGuesses={teamGuesses}
                locations={locations}
                view={view}
                setView={setView}
            >
                <div className="duels-summary-header-container">
                    <div className="duels-summary-switch-view-wrapper">
                        <button className="duels-summary-switch-view-button" onClick={() => {setView(view == "team" ? "round" : "team")}}>Switch to {view == "team" ? "Round" : "Team"} View</button>
                    </div>
                    <div className="duels-summary-header">Game Summary</div>
                    <div className="duels-summary-back-to-party-wrapper">
                        <button className="btn-primary" onClick={() => router.push(`/party`)}>
                            Back To Party
                        </button>
                    </div>
                </div>
            </DuelsSummary>
        </ProtectedRoutes>
    )
}
