import PageTitle from "./include/PageTitle";
import {Link} from "react-router-dom";
import React, {useEffect, useState} from "react";
import {get_ai_models} from "../Utils/Data";

const AiModelList = ({title}) => {
    const [ai_models, setAi_models] = useState([]);

    useEffect(() => {
        const fetchAi_Models = async () => {
            const data = await get_ai_models();
            if (data) {
                setAi_models(data);
            }
        };
        fetchAi_Models();
    }, []);

    const formatParameters = (params) => {
        if (params >= 1000000000) {
            return `${(params / 1000000000).toFixed(1)}B`;
        } else if (params >= 1000000) {
            return `${(params / 1000000).toFixed(1)}M`;
        } else if (params >= 1000) {
            return `${(params / 1000).toFixed(1)}K`;
        }
        return params.toString();
    };

    return (
        <>
            <PageTitle title={title || "AI Models"} />

            <section className="services-one services-one--page">
                <div className="container">
                    <div className="row">
                        {ai_models.length > 0 ?
                            ai_models.map((object, index) => (
                                <div
                                    key={index}
                                    className="col-xl-4 col-lg-4 wow fadeInUp"
                                    data-wow-delay={`${index * 100}ms`}
                                    style={{
                                        visibility: "visible",
                                        animationDelay: `${index * 100}ms`,
                                        animationName: "fadeInUp"
                                    }}
                                >
                                    <Link to={{
                                        pathname: `/ai-models-details`,
                                    }}
                                          state={{object}}>
                                        <div className="services-one__single">
                                            <div className="services-one__single-inner">
                                                <div className="services-one__single-img">
                                                    <div className="inner">
                                                        <img src={object.thumbnail} alt={object.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
                                                    </div>
                                                    <div className="icon">
                                                        <span className="icon-aI-forge-labs" />
                                                    </div>
                                                </div>
                                                <div className="services-one__single-content">
                                                    <div className="services-one__single-content-top">
                                                        <div className="services-one__single-content-top-left">
                                                            <h2>{object.name}</h2>
                                                        </div>
                                                    </div>
                                                    <div className="services-one__single-content-bottom">
                                                        <p>{object.description.substring(0, 120)}...</p>
                                                        <div className="services-one__single-content-bottom-left">
                                                            <div className="services-one__single-content-bottom-left-single">
                                                                <span className="icon-development-1" />
                                                                <p>{object.model_type}</p>
                                                            </div>
                                                            <div className="services-one__single-content-bottom-left-single">
                                                                <span className="icon-web-weave-solutions" />
                                                                <p>{object.framework}</p>
                                                            </div>
                                                            <div className="services-one__single-content-bottom-left-single">
                                                                <span className="icon-aI-forge-labs" />
                                                                <p>{formatParameters(object.parameters)} params</p>
                                                            </div>
                                                            <div className="services-one__single-content-bottom-left-single">
                                                                <span className="icon-cloud-migrate-pro" />
                                                                <p>{object.accuracy}% accuracy</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))
                            : <div className="text-danger mx-auto text-center">
                                <span className="fw-bolder">NO MODELS AVAILABLE</span>
                            </div>}
                    </div>
                </div>
            </section>
        </>
    )
}

export default AiModelList