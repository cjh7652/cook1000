import {useContext} from 'react';
import { useParams } from 'react-router-dom';
import {DataContext} from './../App'

const ClassificationD = () => {
    const {id} = useParams(); //url의 RCP_SEQ
    const {data} = useContext(DataContext)

    const dataItem=data.find(
        item =>item.RCP_SEQ === id
    )
   

    const {HASH_TAG,INFO_CAR,INFO_ENG,INFO_NA,INFO_FAT,RCP_NA_TIP,RCP_PARTS_DTLS,INFO_PRO}=dataItem;

     const source=RCP_PARTS_DTLS ?  RCP_PARTS_DTLS.split("●").map((el) =>el.split(":").map((el)=>el.trim()).filter(Boolean) ).filter((el)=>el.length): [];
    const manuals= Array.from({length:20}, (_, i) => ({  //_ 사용하지 않지만 인덱스는 사용하고자 할떄
        desc: dataItem[`MANUAL${String(i+1).padStart(2,"0")}`],
        img:dataItem[`MANUAL_IMG${String(i+1).padStart(2,"0")}`]
    })).filter((manual) => manual.desc) //설명있으면 필터링해서 가지고 오고 없으면 배열에서 제외

    if(!dataItem) return <p>로딩중....</p>
    return (
        <div className='detail'>
           <img src={dataItem.ATT_FILE_NO_MK} alt={dataItem.RCP_NM} />
           <div className="infos">
                <div className="name">{dataItem.RCP_NM}</div>
           </div>
           <div className="recipeInfo1">
                <h2 className='title'>조리법</h2>
                {
                    manuals.map((manual, index) =>  manual.desc ? (
                        <div key={index} className='descList'>
                            <span className='descTxt'>{manual.desc}</span>
                            <img src={manual.img} alt={HASH_TAG} />
                        </div>
                    ):null)
                }
           </div>
           <div className="tip tipanddtls">
                <span>Tip :</span>
                <p> {RCP_NA_TIP}</p>
            </div>
           <div className="dtls tipanddtls">
                <span>재료</span>
                {
                    source.map((el, index) => (
                        <div className="txt" key={index}>
                            <span className='source-tit'>{el[0]}</span>
                            <span className='source-con'>{el[1]}</span>
                        </div>
                    ))
                }
            </div>
            <div className="recipeInfo2">
                <h2>영양정보</h2>
                <div className="table">
                    <div className="row">
                        <span className="col">열량 : </span>
                        <div className="col">{INFO_ENG} Kal</div>
                    </div>
                    <div className="row">
                        <span className="col">탄수화물 : </span>
                        <div className="col">{INFO_CAR} g</div>
                    </div>
                    <div className="row">
                        <span className="col">단백질 : </span>
                        <div className="col">{INFO_PRO} g</div>
                    </div>
                    <div className="row">
                        <span className="col">지방 : </span>
                        <div className="col">{INFO_FAT} g</div>
                    </div>
                    <div className="row">
                        <span className="col">나트륨 : </span>
                        <div className="col">{INFO_NA} g</div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ClassificationD;