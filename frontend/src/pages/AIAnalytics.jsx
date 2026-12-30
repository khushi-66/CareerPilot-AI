

import { useEffect, useState } from "react";
import axioInstance from "../api/axiosInstance";

import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

export default function AIAnalytics() {

    const [analyticsData, setAnalyticsData] = useState({});
    const [monthlyAIAnalytics, setMonthlyAIAnalytics] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAIAnalytics = async () => {
        try {
            const response = await axioInstance.get("/ai-stats");
            setAnalyticsData(response.data.aiAnalytics || {});
        } catch (error) {
            console.error("Error fetching AI analytics:", error);
        }
    };

    const fetchMonthlyAIAnalytics = async () => {
        try {
            const response = await axioInstance.get("/monthly-ai-stats");
            setMonthlyAIAnalytics(
                response.data.monthlyAIAnalytics || []
            );
        } catch (error) {
            console.error("Error fetching monthly AI analytics:", error);
        }
    };

    useEffect(() => {
        const fetchAllAnalytics = async () => {
            setLoading(true);
            await Promise.all([
                fetchAIAnalytics(),
                fetchMonthlyAIAnalytics()
            ]);
            setLoading(false);
        };

        fetchAllAnalytics();
    }, []);

    const pieData = [
        {
            name: "Successful",
            value: analyticsData.successGenerations || 0
        },
        {
            name: "Failed",
            value: analyticsData.failedGenerations || 0
        }
    ];

    // Professional chart colors
    const COLORS = ["#0F766E", "#D97777"];

    const monthNames = [
        "Jan", "Feb", "Mar", "Apr",
        "May", "Jun", "Jul", "Aug",
        "Sep", "Oct", "Nov", "Dec"
    ];

    const monthlyChartData = monthlyAIAnalytics.map((item) => ({
        month: monthNames[item.month - 1],
        success: item.successGenerations,
        failed: item.failedGenerations,
        successRate: item.successRate
    }));

    // Common chart styles
    const axisStyle = {
        fontSize: 12,
        fill: "#64748B"
    };

    const tooltipStyle = {
        backgroundColor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: "10px",
        padding: "10px 14px",
        boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)"
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2 text-muted">Loading AI Analytics...</p>
            </div>
        );
    }

    const cardStyle = {
        borderRadius: "14px",
        border: "1px solid #E8EDF3",
        boxShadow: "0 3px 12px rgba(15, 23, 42, 0.04)",
        backgroundColor: "#FFFFFF"
    };

    const summaryCards = [
        {
            title: "Total Generations",
            value: analyticsData.totalGenerations || 0,
            color: "#334155",
            background: "#F1F5F9"
        },
        {
            title: "Successful Generations",
            value: analyticsData.successGenerations || 0,
            color: "#0F766E",
            background: "#E6F4F1"
        },
        {
            title: "Failed Generations",
            value: analyticsData.failedGenerations || 0,
            color: "#C45B5B",
            background: "#FCEEEE"
        },
        {
            title: "Success Rate",
            value: `${analyticsData.successRate || 0}%`,
            color: "#4F46E5",
            background: "#EEF2FF"
        }
    ];

    return (
        <div
            className="container-fluid py-4"
            style={{ backgroundColor: "#F8FAFC", minHeight: "100vh" }}
        >

            {/* HEADER */}
            <div className="mb-4">
                <h3
                    className="fw-bold mb-1"
                    style={{ color: "#1E293B" }}
                >
                    AI Analytics Dashboard
                </h3>
                <p className="text-muted mb-0" style={{ fontSize: "14px" }}>
                    Monitor AI generation performance and monthly trends.
                </p>
            </div>

            {/* SUMMARY CARDS */}
            <div className="row g-3 mb-4">

                {summaryCards.map((item) => (
                    <div className="col-xl-3 col-md-6" key={item.title}>
                        <div
                            className="card h-100"
                            style={cardStyle}
                        >
                            <div className="card-body p-4">

                                <div
                                    className="d-flex align-items-center justify-content-center mb-3"
                                    style={{
                                        width: "42px",
                                        height: "42px",
                                        borderRadius: "10px",
                                        backgroundColor: item.background
                                    }}
                                >
                                    <span
                                        style={{
                                            width: "10px",
                                            height: "10px",
                                            borderRadius: "50%",
                                            backgroundColor: item.color
                                        }}
                                    ></span>
                                </div>

                                <p
                                    className="mb-2"
                                    style={{
                                        color: "#64748B",
                                        fontSize: "13px",
                                        fontWeight: "500"
                                    }}
                                >
                                    {item.title}
                                </p>

                                <h3
                                    className="fw-bold mb-0"
                                    style={{ color: item.color }}
                                >
                                    {item.value}
                                </h3>

                            </div>
                        </div>
                    </div>
                ))}

            </div>

            {/* PIE AND LINE CHARTS */}
            <div className="row g-4 mb-4">

                {/* PIE CHART */}
                <div className="col-lg-6">
                    <div className="card h-100" style={cardStyle}>
                        <div className="card-body p-4">

                            <h5
                                className="fw-semibold mb-1"
                                style={{ color: "#1E293B" }}
                            >
                                Overall AI Generation Status
                            </h5>

                            <p className="text-muted mb-3" style={{ fontSize: "13px" }}>
                                Successful vs failed generations
                            </p>

                            <div style={{ width: "100%", height: 300 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={pieData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={105}
                                            innerRadius={65}
                                            paddingAngle={3}
                                            stroke="none"
                                        >
                                            {pieData.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={COLORS[index]}
                                                />
                                            ))}
                                        </Pie>

                                        <Tooltip contentStyle={tooltipStyle} />
                                        <Legend
                                            iconType="circle"
                                            wrapperStyle={{
                                                fontSize: "13px",
                                                color: "#475569"
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                        </div>
                    </div>
                </div>

                {/* LINE CHART */}
                <div className="col-lg-6">
                    <div className="card h-100" style={cardStyle}>
                        <div className="card-body p-4">

                            <h5
                                className="fw-semibold mb-1"
                                style={{ color: "#1E293B" }}
                            >
                                Monthly Success Rate
                            </h5>

                            <p className="text-muted mb-3" style={{ fontSize: "13px" }}>
                                AI generation success percentage
                            </p>

                            <div style={{ width: "100%", height: 300 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart
                                        data={monthlyChartData}
                                        margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
                                    >
                                        <CartesianGrid
                                            stroke="#E8EDF3"
                                            strokeDasharray="3 3"
                                            vertical={false}
                                        />

                                        <XAxis
                                            dataKey="month"
                                            tick={axisStyle}
                                            axisLine={{ stroke: "#E2E8F0" }}
                                            tickLine={false}
                                        />

                                        <YAxis
                                            domain={[0, 100]}
                                            tickFormatter={(value) => `${value}%`}
                                            tick={axisStyle}
                                            axisLine={false}
                                            tickLine={false}
                                        />

                                        <Tooltip
                                            contentStyle={tooltipStyle}
                                            formatter={(value) => [
                                                `${value}%`,
                                                "Success Rate"
                                            ]}
                                        />

                                        <Legend
                                            iconType="circle"
                                            wrapperStyle={{ fontSize: "13px" }}
                                        />

                                        <Line
                                            type="monotone"
                                            dataKey="successRate"
                                            name="Success Rate"
                                            stroke="#4F46E5"
                                            strokeWidth={3}
                                            dot={{
                                                r: 4,
                                                fill: "#4F46E5",
                                                strokeWidth: 2,
                                                stroke: "#FFFFFF"
                                            }}
                                            activeDot={{ r: 7 }}
                                        />

                                    </LineChart>
                                </ResponsiveContainer>
                            </div>

                        </div>
                    </div>
                </div>

            </div>

            {/* BAR CHART */}
            <div className="row">
                <div className="col-12">

                    <div className="card" style={cardStyle}>
                        <div className="card-body p-4">

                            <h5
                                className="fw-semibold mb-1"
                                style={{ color: "#1E293B" }}
                            >
                                Monthly AI Generation Trends
                            </h5>

                            <p className="text-muted mb-3" style={{ fontSize: "13px" }}>
                                Comparison of successful and failed generations
                            </p>

                            <div style={{ width: "100%", height: 350 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={monthlyChartData}
                                        barGap={6}
                                        barCategoryGap="20%"
                                        margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
                                    >

                                        <CartesianGrid
                                            stroke="#E8EDF3"
                                            strokeDasharray="3 3"
                                            vertical={false}
                                        />

                                        <XAxis
                                            dataKey="month"
                                            tick={axisStyle}
                                            axisLine={{ stroke: "#E2E8F0" }}
                                            tickLine={false}
                                        />

                                        <YAxis
                                            allowDecimals={false}
                                            tick={axisStyle}
                                            axisLine={false}
                                            tickLine={false}
                                        />

                                        <Tooltip contentStyle={tooltipStyle} />

                                        <Legend
                                            iconType="circle"
                                            wrapperStyle={{ fontSize: "13px" }}
                                        />

                                        <Bar
                                            dataKey="success"
                                            name="Successful"
                                            fill="#0F766E"
                                            barSize={24}
                                            radius={[5, 5, 0, 0]}
                                        />

                                        <Bar
                                            dataKey="failed"
                                            name="Failed"
                                            fill="#D97777"
                                            barSize={24}
                                            radius={[5, 5, 0, 0]}
                                        />

                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}
