import { FooterComponent, HeaderComponent } from '@/components';
import React from 'react';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <HeaderComponent />
            <div className='main-container'>
                <div className='container mx-auto mt-5'>{children}</div>
            </div>
            <FooterComponent />
        </>
    );
}
