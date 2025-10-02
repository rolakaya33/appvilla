import blogs1 from "./assets/blog-1.jpg";
import blogs2 from "./assets/blog-2.jpg";
import blogs3 from "./assets/blog-3.jpg";
import person1 from "./assets/comment1.jpg";
import person2 from "./assets/comment2.jpg";
import person3 from "./assets/comment3.jpg";
function Blogs() {
    return (
        <>
            <section>
                <div className="feature-title">
                    <h3>Blogs</h3>
                    <h1>Our Latest News
                    </h1>
                    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered
                        <br />
                        alteration in some form.
                    </p>
                </div>
                <div className="blog-cards">
                    <div className="blog-card">
                        <img src={blogs1} alt="1" className="blogs1" />
                        <a href="#" className="blog-link">Blog</a>
                        <a href="#" className="h1">Boost your conversion rate</a>
                        <p>Lorem ipsum dolor sit amet, adipscing elitr, sed
                            <br />
                            diam nonumy eirmod tempor ividunt dolore
                            <br />
                            magna.
                        </p>
                        <div className="person">
                            <div className="person-img">
                                <img src={person1} alt="1" className="person1" />
                            </div>
                            <div className="person-text">
                                <h4><a href="#"> Roel Aufderhar</a></h4>
                                <p>
                                    <a href="#">Mar 15,2023</a>
                                    <small> .</small>
                                    5 min read
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="blog-card">
                        <img src={blogs2} alt="1" className="blogs1" />
                        <a href="#" className="blog-link">Blog</a>
                        <a href="#" className="h1">Boost your conversion rate</a>
                        <p>Lorem ipsum dolor sit amet, adipscing elitr, sed
                            <br />
                            diam nonumy eirmod tempor ividunt dolore
                            <br />
                            magna.
                        </p>
                        <div className="person">
                            <div className="person-img">
                                <img src={person2} alt="2" className="person1" />
                            </div>
                            <div className="person-text">
                                <h4><a href="#"> Roel Aufderhar</a></h4>
                                <p>
                                    <a href="#">Mar 15,2023</a>
                                    <small> .</small>
                                    5 min read
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="blog-card">
                        <img src={blogs3} alt="1" className="blogs1" />
                        <a href="#" className="blog-link">Blog</a>
                        <a href="#" className="h1">Boost your conversion rate</a>
                        <p>Lorem ipsum dolor sit amet, adipscing elitr, sed
                            <br />
                            diam nonumy eirmod tempor ividunt dolore
                            <br />
                            magna.
                        </p>
                        <div className="person">
                            <div className="person-img">
                                <img src={person3} alt="1" className="person1" />
                            </div>
                            <div className="person-text">
                                <h4><a href="#"> Roel Aufderhar</a></h4>
                                <p>
                                    <a href="#">Mar 15,2023</a>
                                    <small> .</small>
                                    5 min read
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>

    );
}
export default Blogs;