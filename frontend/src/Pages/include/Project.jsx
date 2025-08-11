import React from "react";
import {Link} from "react-router-dom";

const Project = ({data}) => {
    return (
        <>
            {data.length > 0 ?
                data.map((object) => (
                    <div
                        className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
                        data-wow-delay=".3s"
                        style={{
                            visibility: "visible",
                            animationDelay: "0.3s",
                            animationName: "fadeInUp"
                        }}
                    >
                        <div className="project-one__single">
                            <div className="project-one__img-box">
                                <div className="project-one__img">
                                    <img src={object.logo} alt=""/>
                                </div>
                                <div className="project-one__content">
                                    <h4 className="project-one__title">
                                        <Link
                                            to={{
                                                pathname: `/project-details`,
                                            }}
                                            state={{object}}
                                        >
                                            {object.title}
                                        </Link>
                                    </h4>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
                : <div className="text-danger mx-auto text-center">
                    <span className="fw-bolder">NO PROJECTS AVAILABLE</span>
                </div>}

        </>
    )
}

export default Project