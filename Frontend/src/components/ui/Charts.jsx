// Note: requires chart.js and react-chartjs-2
import { Line, Bar } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js'

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
)

export function SIPGrowthChart({ monthly = 10000, rate = 0.12, years = 10 }) {
    const periods = years * 12
    const labels = Array.from({ length: years + 1 }, (_, i) => `${i}y`)
    const values = [0]
    let balance = 0
    const monthlyRate = rate / 12
    for (let m = 1; m <= periods; m++) {
        balance = balance * (1 + monthlyRate) + monthly
        if (m % 12 === 0) values.push(Math.round(balance))
    }

    const data = {
        labels,
        datasets: [
            {
                label: 'Projected Value',
                data: values,
                borderColor: 'var(--primary)',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: 'var(--primary)',
                pointBorderColor: 'var(--surface)',
                pointBorderWidth: 2,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: 'var(--accent)',
                pointHoverBorderColor: 'var(--surface)',
                pointHoverBorderWidth: 3,
                fill: true,
                gradient: {
                    backgroundColor: {
                        type: 'linear',
                        x0: 0,
                        y0: 0,
                        x1: 0,
                        y1: 1,
                        colorStops: [
                            {
                                offset: 0,
                                color: 'rgba(0, 212, 255, 0.2)'
                            },
                            {
                                offset: 1,
                                color: 'rgba(0, 212, 255, 0.02)'
                            }
                        ]
                    }
                }
            }
        ]
    }

    const options = {
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'var(--surface)',
                titleColor: 'var(--text)',
                bodyColor: 'var(--text)',
                borderColor: 'var(--primary)',
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: false,
                callbacks: {
                    title: () => 'SIP Growth Projection',
                    label: (context) => {
                        const value = context.parsed.y
                        const year = context.label
                        return `${year}: ₹${value.toLocaleString('en-IN')}`
                    }
                }
            }
        },
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 2000,
            easing: 'easeInOutQuart'
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: 'var(--muted)',
                    font: {
                        size: 12,
                        weight: '500'
                    }
                },
                border: {
                    display: false
                }
            },
            y: {
                grid: {
                    color: 'rgba(255,255,255,0.06)',
                    drawBorder: false
                },
                ticks: {
                    color: 'var(--muted)',
                    font: {
                        size: 12,
                        weight: '500'
                    },
                    callback: function (value) {
                        return '₹' + (value / 100000).toFixed(0) + 'L'
                    }
                },
                border: {
                    display: false
                }
            }
        },
        elements: {
            point: {
                hoverBackgroundColor: 'var(--accent)'
            }
        }
    }

    return (
        <div className="card p-6 hover-lift">
            <div className="flex items-center justify-between mb-4">
                <div className="heading-font text-xl">SIP Growth Projection</div>
                <div className="text-sm text-[var(--muted)]">
                    ₹{monthly.toLocaleString('en-IN')}/month
                </div>
            </div>
            <div className="h-64">
                <Line data={data} options={options} />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[var(--primary)]"></div>
                    <span className="text-[var(--muted)]">Projected Value</span>
                </div>
                <div className="text-[var(--accent)] font-semibold">
                    {rate * 100}% p.a.
                </div>
            </div>
        </div>
    )
}

export function BarComparisonChart({ labels = ["MF", "FD", "PPF"], values = [12, 7, 7.1] }) {
    const data = {
        labels,
        datasets: [
            {
                label: 'Returns %',
                data: values,
                backgroundColor: [
                    'var(--primary)',
                    'var(--accent)',
                    'var(--success)'
                ],
                borderRadius: 8,
                borderSkipped: false,
            }
        ]
    }

    const options = {
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'var(--surface)',
                titleColor: 'var(--text)',
                bodyColor: 'var(--text)',
                borderColor: 'var(--primary)',
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: false,
                callbacks: {
                    title: () => 'Investment Comparison',
                    label: (context) => {
                        const value = context.parsed.y
                        const label = context.label
                        return `${label}: ${value}% p.a.`
                    }
                }
            }
        },
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1500,
            easing: 'easeInOutQuart'
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: 'var(--muted)',
                    font: {
                        size: 12,
                        weight: '500'
                    }
                },
                border: {
                    display: false
                }
            },
            y: {
                grid: {
                    color: 'rgba(255,255,255,0.06)',
                    drawBorder: false
                },
                ticks: {
                    color: 'var(--muted)',
                    font: {
                        size: 12,
                        weight: '500'
                    },
                    callback: function (value) {
                        return value + '%'
                    }
                },
                border: {
                    display: false
                }
            }
        }
    }

    return (
        <div className="card p-6 hover-lift">
            <div className="heading-font text-xl mb-4">Investment Comparison</div>
            <div className="h-64">
                <Bar data={data} options={options} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs ">
                {labels.map((label, index) => (
                    <div key={label} className="flex items-center gap-2">
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: data.datasets[0].backgroundColor[index] }}
                        ></div>
                        <span className="text-[var(--muted)]">{label}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}


