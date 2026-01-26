import React,{useContext} from 'react';
import { DataContext } from '../App';
import './ranking.scss';

const Ranking = () => {
    const {data} = useContext(DataContext);

    const wayRanking=Object.entries(
        data.reduce((acc, item) => {
            const way = item.RCP_WAY2;
            if(!acc[way]){
                acc[way] = {
                    count:1,
                    image: item.ATT_FILE_NO_MAIN
                }
            }else{
                acc[way].count += 1;
            }
           
            return acc;
        }, {})
    ).sort((a,b) => b[1].count - a[1].count)
    return (
        <div className='rank'>
            <h2>조리법 랭킹</h2>
           <ul className="rankignList">
                {
                  wayRanking.map(([way,info], index) => (
                    <li key={index} className={`ranks ranks-${index+1}`}>
                        
                        <div className='rankInfo'>
                            <span className="rankNum">{index +1}위</span>
                            <span className="rankName">{way}</span>
                            <span className="rankCount">{info.count}개</span>
                        </div>
                        <img src={info.image} alt={way} />
                    </li>
                  ))  
                }
           </ul>
        </div>
    );
};

export default Ranking;