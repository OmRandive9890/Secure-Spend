import { getUserAccounts } from '@/actions/dashboard';
import AddTransactionForm from '../_componenets/transaction-form';
import { defaultCategories } from '@/data/categories';
import { getTransaction } from '@/actions/transaction';

const AddTransactionPage = async ({searchParams}) => {
    const accounts = await getUserAccounts();

    const editId = searchParams?.edit;

    let initialData = null;
    if(editId){
        const transaction = await getTransaction(editId);
        initialData = transaction;
    }

    return (
        <div className='max-w-3xl mx-auto px-3'>
            <h1 className='text-5xl bg-gradient-to-br from-blue-600 to-purple-600 font-extrabold
                tracking-tighter pr-2 pb-4 bg-clip-text text-transparent capitalize mb-8'>{editId ?"edit" : "Add"} Transaction</h1>
                <AddTransactionForm
                    accounts={accounts}
                    categories={defaultCategories}
                    editMode={!!editId}
                    initialData={initialData}
                />
        </div>
    )
}

export default AddTransactionPage
