import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
// WHY THE HELL DID THE AI MAKE THIS DUMB ROUTING, SPEND 12 MINUTES FIXING THIS
export const routes: Routes = [

  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login')
        .then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register.component')
        .then(m => m.RegisterComponent)
  },


  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./dashboard/dashboard')
        .then(m => m.DashboardComponent)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./user/profile')
        .then(m => m.ProfileComponent)
  },


  {
    path: 'transactions',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./transactions/transactionList')
        .then(m => m.TransactionList)
  },
  {
    path: 'transactions/new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./transactions/transactionForm')
        .then(m => m.TransactionForm)
  },
  {
    path: 'transactions/:id/edit',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./transactions/transactionForm')
        .then(m => m.TransactionForm)
  },


  {
    path: 'categories',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./categories/categoryList')
        .then(m => m.CategoryList)
  },
  {
    path: 'categories/new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./categories/categoryForm')
        .then(m => m.CategoryFormComponent)
  },
  {
    path: 'categories/:id/edit',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./categories/categoryForm')
        .then(m => m.CategoryFormComponent)
  },


  {
    path: 'budgets',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./categories/budgetComp')
        .then(m => m.BudgetComponent)
  },


  {
    path: 'search',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./transactions/transactionsearch')
        .then(m => m.TransactionSearchComponent)
  },



  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  },
  
{
  path: 'transactions/:id',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./transactions/transactionDetail')
      .then(m => m.TransactionDetailComponent)
}

];