import React from 'react';

function AddNewProduct(props) {
    return (
        <div className='form'>
            <table>
                <tr>
                    <td>Title</td>
                    <td><input type='text'/></td>
                </tr>
                
                <tr>
                    <td>Price</td>
                    <td><input type='text'/></td>
                </tr>
                <tr>
                    <td>Description</td>
                    <td><input type='text'/></td>
                </tr>
                <tr>

                    <td><button>Submit</button></td>
                </tr>

            </table>
        </div>
    );
}

export default AddNewProduct;