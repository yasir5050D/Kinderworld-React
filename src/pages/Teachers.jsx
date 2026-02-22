import { useEffect } from 'react';
import { usePublicStore } from '../store/publicStore';
import { toAbsoluteUrl } from '../api/publicApi';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Teachers = () => {
    const { teacherItems, fetchTeachers, isTeachersLoading, teachersError } = usePublicStore();

    useEffect(() => {
        fetchTeachers();
    }, [fetchTeachers]);

    if (teachersError) {
        return <div className="text-center py-5 text-danger">Error loading our team: {teachersError}</div>;
    }

    return (
        <>
            {/* ======== 2.1. Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center">
                        <h1>Our Team</h1>
                        <p>Meet our dedicated team of experienced educators committed to nurturing young minds and fostering a love for learning at Kinderworld School.</p>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.1. Subpage_Hero section ======== */}

            {/* ======== 1.8. Teachers section ========  */}
            <section className="Teachers px-0">
                <div className="container">
                    <div className="d-flex justify-content-center align-items-center text-center flex-column mx-auto">
                        <h2>Experienced Teachers</h2>
                        <p>Our passionate educators bring years of experience and dedication to create a nurturing environment where every child can thrive and reach their full potential.</p>
                    </div>

                    {isTeachersLoading ? (
                        <LoadingSpinner message="Meeting our wonderful team..." />
                    ) : (
                        <div className="row gy-lg-5 gy-4">
                            {teacherItems.map((teacher, i) => (
                                <div className="col-lg-4 col-md-6 col-sm-6" key={teacher.id || i}>
                                    <div className="position-relative overflow-hidden">
                                        <figure>
                                            <img
                                                className="rounded-circle w-100"
                                                src={toAbsoluteUrl(teacher.photoUrl)}
                                                alt={teacher.fullName}
                                                style={{ aspectRatio: '1/1', objectFit: 'cover' }}
                                            />
                                        </figure>
                                        <div className="position-absolute text-center h-100 w-100 flex-column align-items-center justify-content-center">
                                            <h3>{teacher.fullName}</h3>
                                            <p>{teacher.designation}</p>
                                            <div className="d-flex justify-content-center gap-2 align-items-center">
                                                <a href="#"><i className="fab fa-facebook-f"></i></a>
                                                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                                                <a href="#"><i className="fab fa-pinterest-p"></i></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
            {/* ======== End of 1.8. Teachers section ========  */}
        </>
    );
};

export default Teachers;

