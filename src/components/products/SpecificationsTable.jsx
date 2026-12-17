import { useTranslation } from 'react-i18next';
import './SpecificationsTable.css';

function getLocalizedValue(value, language) {
    if (typeof value === 'string' || typeof value === 'number') {
        return value;
    }

    return value?.[language] ?? value?.en ?? value?.ka ?? '';
}

function SpecificationsTable({ specifications, language }) {
    const { t } = useTranslation();

    if (!specifications || specifications.length === 0) {
        return null;
    }

    return (
        <section className="specifications-section">
            <table className="specifications-table">
                <tbody>
                    {specifications.map((specification, index) => (
                        <tr key={index}>
                            <th scope="row">
                                {getLocalizedValue(
                                    specification.label,
                                    language
                                )}
                            </th>

                            <td>
                                {getLocalizedValue(
                                    specification.value,
                                    language
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default SpecificationsTable;