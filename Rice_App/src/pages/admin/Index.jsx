import React from 'react'

import ProductList from '../../components/products/ProductList';
import Charts from '../../components/charts/Charts';
import TopSellersTable from '../../components/tables/TOPSellersTable';
import { sellersData } from '../../api/table';
import Header from '../../components/admin/Header';
import Sidebar from '../../components/admin/Sidebar';

import ProductsTable from '../../components/tables/ProductsTable';
import OrdersTable from '../../components/tables/OrdersTable';
const Index = () => {
  return (
    <>
        <Header />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4 bg-light">

          <div className="mt-4">
            <ProductList />
            <Charts />
            
          </div>

        </main>
        </div>
        <div style={{ padding: "20px" }}>
        <h1 style={{ fontWeight: "bold", marginBottom: "20px" }}>Top Sellers</h1>
       <TopSellersTable data={sellersData} />
   
   <ProductsTable/>
   <OrdersTable/>
      </div>
      </>


  )
}

export default Index;
