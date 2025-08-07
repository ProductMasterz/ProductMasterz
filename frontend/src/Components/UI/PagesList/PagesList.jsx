'use client'

import Link from 'next/link'
import React from 'react'

function SinglePage({item}) {

    const statusStyle = {
        padding: '3px 7px',
        borderRadius: '5px',
        color: 'white',
        backgroundColor: item.status === 'published' ? 'green' : 'gray',
        marginLeft: '10px',
        fontSize: '12px'
    }

    return (
        <div>
            <div
                key={item.id}
                className='d-block single-page-list d-flex justify-content-between align-items-center'
            >

                <div className='d-flex align-items-center'>
                    <h3>{item.pageUrlName}</h3>
                    <span style={statusStyle}>{item.status}</span>
                </div>

                <div className="icons d-flex">
                    {item.langs.includes('ar') && <Link href={`/edit/${item.pageUrlName}?lang=ar`} target='_blank'> Ar</Link>}
                    {item.langs.includes('en') && <Link className='ml-3' href={`/edit/${item.pageUrlName}?lang=en`} target='_blank'> En</Link>}
                </div>
            </div>
        </div>
    )
}

function PagesList({ pagesName }) {

    return (
        <div className='mt-5'>
            {
                pagesName.map(item => (
                   <SinglePage item={item} key={item.id} />
                ))
            }
        </div>

    )
}

export default PagesList