import MEDAL_TOTALS from './medalCounts'

const GOLD_COLOR = "#ffdf20"
const SILVER_COLOR = "#90a1b9"
const BRONZE_COLOR = "#7e2a0c"

export function CoinTrackerChart() {
    console.log('MEDAL_TOTALS: ', MEDAL_TOTALS)

    const medalArray = Object.keys(MEDAL_TOTALS).map((MEDAL_KEY) => {
        return { country: MEDAL_KEY, medals: MEDAL_TOTALS[MEDAL_KEY]}
    })

    const sortedMedalArray = medalArray.sort((a,b) => {
        const aTotal = a.medals.gold + a.medals.silver + a.medals.bronze
        const bTotal = b.medals.gold + b.medals.silver + b.medals.bronze

        return bTotal - aTotal
    })

    const renderMedals = []
    for (let i = 0; i < 8; i++) {
        renderMedals.push(sortedMedalArray[i])
    }



    return (
        <div>
            <p>Medal Totals go here</p>
            <div style={{ width: '100%', height: '250px', padding: '32px', border: '2px black solid', display: 'flex', flexDirection: 'row', gap: '24px', alignItems: 'flex-end'}}>
            {
                renderMedals.map((medalTotal, index) => {
                    const barHeight = medalTotal?.medals.gold + medalTotal?.medals.silver + medalTotal?.medals.bronze
                    return (
                        <>
                        <div key={`medal-${index}`} style={{ display: 'flex', flexDirection: 'column', height: barHeight, width: '80px'}}>
                            {medalTotal?.medals.gold && (
                                <div style={{ backgroundColor: GOLD_COLOR, height: `${medalTotal?.medals.gold * 10}px` }} />
                            )}
                             {medalTotal?.medals.silver && (
                                <div style={{ backgroundColor: SILVER_COLOR, height: `${medalTotal?.medals.silver * 10}px` }} />
                            )}
                             {medalTotal?.medals.bronze && (
                                <div style={{ backgroundColor: BRONZE_COLOR, height: `${medalTotal?.medals.bronze * 10}px` }} />
                            )}
                        </div>
                        {medalTotal.country}
                        {gold + silver+ bronze}
                        </>
                    )
                })
            }
            </div>
            
        </div>
    )

}