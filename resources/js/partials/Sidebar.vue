<template>
    <aside class="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
        <!--begin::Sidebar Brand-->
        <div class="sidebar-brand">
            <a href="../docs/introduction.html" class="brand-link">
                <img
                    src="../../assets/img/AdminLTELogo.png"
                    alt="AdminLTE Logo"
                    class="brand-image opacity-75 shadow"
                />
                <span class="brand-text fw-light">
                    AdminLTE 4 <span class="opacity-75">&middot; Docs</span>
                </span>
            </a>
        </div>
        <!--end::Sidebar Brand-->
        <!--begin::Sidebar Search-->
        <div class="sidebar-search" role="search">
            <p
                class="fs-7 text-secondary mt-2 mb-0"
                data-lte-search-empty
                role="status"
                hidden
            >
                No matching pages.
            </p>
        </div>
        <!--end::Sidebar Search-->
        <!--begin::Sidebar Wrapper-->
        <div class="sidebar-wrapper">
            <nav class="mt-2" aria-label="Documentation navigation">
                <!--begin::Sidebar Menu-->
                <ul
                    class="nav sidebar-menu flex-column"
                    data-lte-toggle="treeview"
                    data-accordion="false"
                    id="docs-navigation"
                >
                    <li class="nav-header">START HERE</li>
                    <li class="nav-item">
                        <router-link to="/home" class="nav-link"
                            ><i class="nav-icon bi bi-house-check-fill"></i>
                            <p>Home</p></router-link
                        >
                    </li>
                    <li class="nav-item">
                        <router-link to="/about" class="nav-link"
                            ><i class="nav-icon bi bi-file-person-fill"></i>
                            <p>About</p></router-link
                        >
                    </li>
                    <li class="nav-item">
                        <router-link to="/product" class="nav-link"
                            ><i class="nav-icon bi bi-kanban-fill"></i>
                            <p>Product</p></router-link
                        >
                    </li>
                </ul>
                <!--end::Sidebar Menu-->
            </nav>
        </div>
        <!--end::Sidebar Wrapper-->
    </aside>
</template>
