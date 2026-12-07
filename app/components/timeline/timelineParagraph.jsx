import { styles } from './timelineStyles';

export default function TimelineParagraph({ exp }) {
    return (
        <div className='pt-4' style={styles.paragraph}>
            <h5 className='fw-light fs-6'>{`${exp.duration.start} - ${exp.duration.end}`}</h5>
            <h3 className='pt-2'>{exp.title}</h3>
            <h4 className='fw-lighter fs-4'>{exp.company}</h4>
            {exp.roles && (
                <div className='my-3'>
                    {exp.roles.map((role, index) => (
                        <div key={index} className='d-flex'>
                            <div className='d-flex flex-column align-items-center me-3'>
                                <span style={index === 0 ? styles.roleDotActive : styles.roleDot}></span>
                                {index < exp.roles.length - 1 && <span style={styles.roleLine}></span>}
                            </div>
                            <div className='pb-3'>
                                <div className='fs-5 fw-normal'>{role.title}</div>
                                <div className='small fw-light opacity-75'>{`${role.start} - ${role.end}`}</div>
                                {role.description && (
                                    <ol className='mt-2 mb-0 ps-3'>
                                        {role.description.map((point, i) => (
                                            <li key={i} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: point }} />
                                        ))}
                                    </ol>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {Array.isArray(exp.description) ? (
                <ol className='py-2 ps-3'>
                    {exp.description.map((point, index) => (
                        <li key={index} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: point }} />
                    ))}
                </ol>
            ) : exp.description && (
                <p className='py-2' suppressHydrationWarning dangerouslySetInnerHTML={{ __html: exp.description }} />
            )}
        </div>
    )
}