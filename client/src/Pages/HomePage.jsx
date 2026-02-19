import { useState } from 'react'
import { useEffect } from 'react'
import './HomPage.css'

function HomePage() {

    const [search, setSearch] = useState("")
    const [greader, setGreader] = useState(null)
    const [small, setSmall] = useState(null)
    console.log(search)
    console.log(greader)
    console.log(small)
    const [ff, setFf] = useState([])
    console.log(ff)



    const [complaints, setComplaints] = useState([])

    const fetchAll = async () => {
        try {
            const res = await fetch('http://localhost:5000')
            const data = await res.json()
            setComplaints(data)

        } catch (err) {
            console.log(err)
        }
    }



    useEffect(() => {
        fetchAll()
    }, [])

    const filter = () => {
        if(!greader && !small){
            const filterName = complaints.filter(t => (String(t.country_txt) === String(search)))
            setFf(prev => [...filterName])    
        }
        else if (!search && !small){
            const filterGread = complaints.filter(t => Number(t.iyear) > Number(greader))
            setFf(prev => [...filterGread])
        }
        else if (!search && !greader){
            const filtersmall = complaints.filter(t => Number(t.iyear) < Number(small))
            setFf(prev => [...filtersmall])
        }

        else if(search && greader){
            const filterName = complaints.filter(t => (String(t.country_txt) === String(search)))
            const filterGread = filterName.filter(t => Number(t.iyear) > Number(greader))
            setFf(prev => [...filterGread])
        }
        else if(search && small){
            const filterName = complaints.filter(t => (String(t.country_txt) === String(search)))
            const filtersmall = filterName.filter(t => Number(t.iyear) < Number(small))
            setFf(prev => [...filtersmall])
        }

        else if(greader && small) {
            const filterGread = complaints.filter(t => Number(t.iyear) > Number(greader))
            const filtersmall = filterGread.filter(t => Number(t.iyear) < Number(small))
            setFf(prev => [...filtersmall])
        }
        if (search && greader && small){
            const filterName = complaints.filter(t => (String(t.country_txt) === String(search)))
            const filterGread = filterName.filter(t => Number(t.iyear) > Number(greader))
            const filtersmall = filterGread.filter(t => Number(t.iyear) < Number(small))
            setFf(prev => [...filtersmall])

        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
    }


    return (
        <>
            <nav>
                <form onSubmit={handleSubmit}>
                    <label>Search</label>
                    <input value={search} onChange={e => setSearch(e.target.value)}></input>
                    <label>{'Year >'}</label>
                    <input value={greader} onChange={e => setGreader(e.target.value)}></input>
                    <label>{'Year <'}</label>
                    <input value={small} onChange={e => setSmall(e.target.value)}></input>
                    <button type='submit' onClick={filter}>Filter</button>
                </form>
            </nav>

            {(!search && !greader && !small) &&

                <table>
                    <th>
                        <td>eventid</td>
                        <td>iyear</td>
                        <td>country</td>
                        <td>city</td>
                        <td>attacktype</td>
                        <td>motive</td>
                    </th>
                    <tr>

                        {complaints.map(e => (
                            <tr>
                                <td>{e.eventid} </td>
                                <td>  {e.iyear}</td>
                                <td>{e.country_txt}</td>
                                <td>{e.city}</td>
                                <td>{e.attacktype1_txt}</td>
                                <td>{e.motive}</td>

                            </tr>
                        ))}
                    </tr>
                </table>
            }

            {(search || greader || small) &&

                <table>
                    <th>
                        <td>eventid</td>
                        <td>iyear</td>
                        <td>country</td>
                        <td>city</td>
                        <td>attacktype</td>
                        <td>motive</td>
                    </th>
                    

                        {ff.map(e => (
                            <tr>
                                <td>{e.eventid} </td>
                                <td>  {e.iyear}</td>
                                <td>{e.country_txt}</td>
                                <td>{e.city}</td>
                                <td>{e.attacktype1_txt}</td>
                                <td>{e.motive}</td>

                            </tr>
                        ))}
                    
                </table>
            }





















        </>
    )
}

export default HomePage
