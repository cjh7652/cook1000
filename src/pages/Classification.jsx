import React, {useContext} from 'react';
import {DataContext} from './../App';
import { Link } from 'react-router-dom';

const Classification = () => {
    const {data,isloading} = useContext(DataContext);
   /*  const {id} = useParams(); */

     /* const filterData=data.filter((item) => item.RCP_PAT2 === id) */
    return (
       <div>

            <div className="list">
                {
                    data.map((item) => (
                        <div key={item.RCP_SEQ}>
                            <Link to={`/classification/${item.RCP_SEQ}`}>
                                <div className="item-img">
                                    <img src={item.ATT_FILE_NO_MAIN} alt={item.RCP_NM} />
                                </div>
                            </Link>
                        </div>
                    ))
                }
            </div>
       </div>
    );
};

export default Classification;