import React from "react";
import { useLocation } from "react-router-dom";
import PageTitle from "./include/PageTitle";

function AIModel() {
    const location = useLocation();
    const modelData = location.state?.object;

    if (!modelData) {
        return (
            <>
                <PageTitle title="AI Model Not Found" />
                <section className="project-details">
                    <div className="container">
                        <div className="text-center">
                            <h2>AI Model not found</h2>
                            <p>Please select a valid AI model from the list.</p>
                        </div>
                    </div>
                </section>
            </>
        );
    }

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
            <PageTitle title={modelData.name} />

            <section className="project-details">
                <div className="container">
                    <div className="project-details__inner">
                        <div className="project-details__text1">
                            <div className="row">
                                <div className="col-xl-8">
                                    <div className="project-details__text1-img">
                                        <div className="single-img">
                                            <img src={modelData.thumbnail} alt={modelData.name} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4">
                                    <div className="project-details__text1-list">
                                        <h3>Model Specifications</h3>
                                        <ul>
                                            <li>
                                                <div className="icon-box">
                                                    <span className="icon-development-1" />
                                                </div>
                                                <div className="text-box">
                                                    <h4>Type</h4>
                                                    <p>{modelData.model_type}</p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon-box">
                                                    <span className="icon-web-weave-solutions" />
                                                </div>
                                                <div className="text-box">
                                                    <h4>Framework</h4>
                                                    <p>{modelData.framework}</p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon-box">
                                                    <span className="icon-app-swift" />
                                                </div>
                                                <div className="text-box">
                                                    <h4>Version</h4>
                                                    <p>{modelData.version}</p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon-box">
                                                    <span className="icon-aI-forge-labs" />
                                                </div>
                                                <div className="text-box">
                                                    <h4>Parameters</h4>
                                                    <p>{formatParameters(modelData.parameters)}</p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon-box">
                                                    <span className="icon-cloud-migrate-pro" />
                                                </div>
                                                <div className="text-box">
                                                    <h4>Accuracy</h4>
                                                    <p>{modelData.accuracy}%</p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon-box">
                                                    <span className="icon-training-1" />
                                                </div>
                                                <div className="text-box">
                                                    <h4>Latency</h4>
                                                    <p>{modelData.latency}ms</p>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="icon-box">
                                                    <span className="icon-development-1" />
                                                </div>
                                                <div className="text-box">
                                                    <h4>Throughput</h4>
                                                    <p>{modelData.throughput} req/s</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="project-details__text2">
                            <h3>Description</h3>
                            <p>{modelData.description}</p>
                        </div>

                        <div className="project-details__text3">
                            <h3>Applications</h3>
                            <div className="row">
                                {modelData.applications.map((app, index) => (
                                    <div key={index} className="col-xl-4 col-lg-4">
                                        <div className="project-details__text3-single">
                                            <h4>
                                                <span className="icon-check" />
                                                {app}
                                            </h4>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default AIModel; 