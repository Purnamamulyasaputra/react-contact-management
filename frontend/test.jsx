  <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route element={<Layout/>}>
                <Route path="/register" element={<UserRegister/>}/>
                <Route path="/login" element={<UserLogin/>}/>
            </Route>
            <Route path='/' element={<Directed/>}>
                <Route path="dashboard" element={<DashboardLayout/>}>

                    <Route path="users">
                        <Route path="profile" element={<UserProfile/>}/>
                        <Route path="logout" element={<UserLogout/>}/>
                    </Route>

                    <Route path="contacts">
                        <Route index element={<ContactList/>}/>
                        <Route path="create" element={<ContactCreate/>}/>
                        <Route path=":id">
                            <Route index element={<ContactDetail/>}/>
                            <Route path="edit" element={<ContactEdit/>}/>
                            <Route path="addresses">
                                <Route path="create" element={<AddressCreate/>}/>
                                <Route path=":addressId/edit" element={<AddressEdit/>}/>
                            </Route>
                        </Route>
                    </Route>
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
</StrictMode>



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path='/' element={<Directed/>}></Route>
          <Route path="/register" element={<UserRegister/>}/>
          <Route path="/login" element={<UserLogin/>}/>
        </Route>
        <Route path="/dashboard" element={<DashboardLayout/>}>

          <Route path="users">
            <Route path="profile" element={<UserProfile/>}/>
            <Route path="logout" element={<UserLogout/>}/>
          </Route>

          <Route path="contacts">
            <Route index element={<ContactList/>}/>
            <Route path="create" element={<ContactCreate/>}/>
            <Route path=":id">
              <Route index element={<ContactDetail/>}/>
              <Route path="edit" element={<ContactEdit/>}/>
              <Route path="addresses">
                <Route path="create" element={<AddressCreate/>}/>
                <Route path=":addressId/edit" element={<AddressEdit/>}/>
              </Route>
            </Route>
          </Route>
        </Route>

        {/* <Route path="/error" element={
          <div className="min-h-screen flex items-center justify-center">
            <ErrorBoundary>
              <div>Error Page</div>
            </ErrorBoundary>
          </div>
        }/> */}

        {/* <Route path="*" element={<Error404 />} /> */}

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)